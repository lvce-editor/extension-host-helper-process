import * as Assert from '../Assert/Assert.ts'
import * as HandleIpc from '../HandleIpc/HandleIpc.ts'
import * as IpcChild from '../IpcChild/IpcChild.ts'
import * as IpcChildType from '../IpcChildType/IpcChildType.ts'
import * as IpcId from '../IpcId/IpcId.ts'

const handleClose = () => {
  process.exit(0)
}

export const handleElectronMessagePort = async (messagePort: unknown, ipcId: unknown): Promise<void> => {
  Assert.object(messagePort)
  const ipc = await IpcChild.listen({
    messagePort,
    method: IpcChildType.ElectronMessagePort,
  })
  HandleIpc.handleIpc(ipc)
  if (ipcId === IpcId.ExtensionHostWorker) {
    ;(ipc as EventTarget).addEventListener('close', handleClose)
  }
}
