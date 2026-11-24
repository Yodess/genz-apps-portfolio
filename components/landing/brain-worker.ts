// Web Worker : génère le nuage « cerveau » hors du fil principal et renvoie des tableaux typés transférés.
import { generateBrainData } from './brain-geometry'

type BrainRequest = { count: number; seed: number }
type WorkerScope = {
  onmessage: ((event: MessageEvent<BrainRequest>) => void) | null
  postMessage: (message: unknown, transfer: Transferable[]) => void
}

const scope = self as unknown as WorkerScope

scope.onmessage = (event) => {
  const data = generateBrainData(event.data.count, event.data.seed)
  scope.postMessage(data, [
    data.positions.buffer,
    data.scatter.buffer,
    data.colors.buffer,
    data.meta.buffer,
    data.normals.buffer,
    data.outline.buffer,
  ])
}
