import { isFinished, isLive, isScheduled } from './matchStatus.js'

export function getSelections(groups) {
  return groups.flatMap((group) =>
    group.teams.map((team) => ({ ...team, group: group.name })),
  )
}

export function calculateStandings(group, matches) {
  const standings = group.teams.map((team) => ({
    ...team,
    played: 0,
    won: 0,
    drawn: 0,
    lost: 0,
    goalsFor: 0,
    goalsAgainst: 0,
    goalDifference: 0,
    points: 0,
  }))

  const standingsByTeam = new Map(standings.map((team) => [team.name, team]))

  matches
    .filter((match) => isFinished(match) && match.group === group.name)
    .forEach((match) => {
      const home = standingsByTeam.get(match.homeTeam)
      const away = standingsByTeam.get(match.awayTeam)

      if (!home || !away || match.score.home === null || match.score.away === null) {
        return
      }

      home.played += 1
      away.played += 1
      home.goalsFor += match.score.home
      home.goalsAgainst += match.score.away
      away.goalsFor += match.score.away
      away.goalsAgainst += match.score.home

      if (match.score.home > match.score.away) {
        home.won += 1
        home.points += 3
        away.lost += 1
      } else if (match.score.home < match.score.away) {
        away.won += 1
        away.points += 3
        home.lost += 1
      } else {
        home.drawn += 1
        away.drawn += 1
        home.points += 1
        away.points += 1
      }
    })

  return standings
    .map((team) => ({
      ...team,
      goalDifference: team.goalsFor - team.goalsAgainst,
    }))
    .sort((a, b) =>
      b.points - a.points
      || b.goalDifference - a.goalDifference
      || b.goalsFor - a.goalsFor
      || a.name.localeCompare(b.name),
    )
}

export function calculateTournamentStats(matches) {
  const finished = matches.filter(isFinished)
  const live = matches.filter(isLive)
  const upcoming = matches.filter(isScheduled)
  const totalGoals = finished.reduce((total, match) => total + match.score.home + match.score.away, 0)
  const averageGoals = finished.length ? totalGoals / finished.length : 0
  const teamStats = new Map()

  function ensureTeam(name) {
    if (!teamStats.has(name)) {
      teamStats.set(name, { name, goalsFor: 0, goalsAgainst: 0, played: 0 })
    }

    return teamStats.get(name)
  }

  finished.forEach((match) => {
    const home = ensureTeam(match.homeTeam)
    const away = ensureTeam(match.awayTeam)

    home.goalsFor += match.score.home
    home.goalsAgainst += match.score.away
    home.played += 1
    away.goalsFor += match.score.away
    away.goalsAgainst += match.score.home
    away.played += 1
  })

  const biggestWin = finished.reduce((best, match) => {
    const difference = Math.abs(match.score.home - match.score.away)
    return !best || difference > best.difference ? { match, difference } : best
  }, null)

  const highestScoringMatch = finished.reduce((best, match) => {
    const goals = match.score.home + match.score.away
    return !best || goals > best.goals ? { match, goals } : best
  }, null)

  const teams = [...teamStats.values()]
  const topScoringTeam = teams.sort((a, b) => b.goalsFor - a.goalsFor || a.name.localeCompare(b.name))[0] || null
  const bestDefense = teams
    .filter((team) => team.played > 0)
    .sort((a, b) => a.goalsAgainst - b.goalsAgainst || b.played - a.played || a.name.localeCompare(b.name))[0] || null

  return {
    totalMatches: matches.length,
    finished: finished.length,
    upcoming: upcoming.length,
    live: live.length,
    totalGoals,
    averageGoals,
    biggestWin,
    highestScoringMatch,
    topScoringTeam,
    bestDefense,
  }
}
