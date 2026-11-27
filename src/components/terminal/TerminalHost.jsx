import React from 'react'
import TerminalWindow from './TerminalWindow'
import TerminalMinimized from './TerminalMinimized'
import { useGitHubData } from '../../hooks/useGitHubData'

/**
 * Loaded on demand (React.lazy) the first time the terminal opens, so the
 * copilot client, prompts and the GitHub API call never block first paint.
 */
export default function TerminalHost({ terminal, bootQuery }) {
  const { repos } = useGitHubData()
  if (terminal.isMinimized) return <TerminalMinimized restore={terminal.restoreTerminal} />
  if (!terminal.isOpen) return null
  return <TerminalWindow terminal={terminal} repos={repos} bootQuery={bootQuery} />
}
