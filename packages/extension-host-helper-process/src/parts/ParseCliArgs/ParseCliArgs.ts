import minimist from 'minimist'

export const parseCliArgs = (args: readonly string[]): Record<string, unknown> => {
  const CLI_OPTIONS = {}
  const parsedArgs = minimist(args, CLI_OPTIONS)
  return parsedArgs
}
