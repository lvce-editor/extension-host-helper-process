import * as Assert from '../Assert/Assert.ts'
import { VError } from '../VError/VError.ts'

type Command = (...args: readonly unknown[]) => Promise<unknown>
type Execute = (key: string, ...args: readonly unknown[]) => Promise<unknown>

interface State {
  commands: Record<string, Command>
  execute: Execute | undefined
}

const state: State = {
  commands: Object.create(null),
  execute: undefined,
}

const registerCommand = (key: string, fn: unknown) => {
  try {
    Assert.string(key)
    Assert.fn(fn)
    state.commands[key] = fn as Command
  } catch (error) {
    throw new VError(error, `Failed to register command ${key}`)
  }
}

export const registerCommands = (commandMap: object) => {
  for (const [key, value] of Object.entries(commandMap)) {
    registerCommand(key, value)
  }
}

export const getCommand = (key: string): Command | undefined => {
  const { commands, execute } = state
  if (key in commands) {
    return commands[key]
  }
  if (execute) {
    return (...args: readonly unknown[]) => {
      return execute(key, ...args)
    }
  }
  return undefined
}

export const setExecute = (fn: unknown): void => {
  state.execute = fn as Execute
}
