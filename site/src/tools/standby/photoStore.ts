/**
 * 照片库：浏览器 IndexedDB 存储，不上传服务器。
 * 照片幻灯片模块与配置页的照片管理共用。
 */

export interface PhotoRec {
  id: string;
  name: string;
  blob: Blob;
  addedAt: number;
}

const DB_NAME = 'standby-photos';
const STORE = 'photos';

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const rq = indexedDB.open(DB_NAME, 1);
    rq.onupgradeneeded = () => {
      if (!rq.result.objectStoreNames.contains(STORE)) {
        rq.result.createObjectStore(STORE, { keyPath: 'id' });
      }
    };
    rq.onsuccess = () => resolve(rq.result);
    rq.onerror = () => reject(rq.error);
  });
}

async function run<T>(mode: IDBTransactionMode, fn: (store: IDBObjectStore) => IDBRequest): Promise<T> {
  const db = await openDb();
  return new Promise<T>((resolve, reject) => {
    const t = db.transaction(STORE, mode);
    const rq = fn(t.objectStore(STORE));
    rq.onsuccess = () => resolve(rq.result as T);
    rq.onerror = () => reject(rq.error);
    t.oncomplete = () => db.close();
  });
}

export function listPhotos(): Promise<PhotoRec[]> {
  return run<PhotoRec[]>('readonly', (s) => s.getAll());
}

export async function addPhoto(blob: Blob, name: string): Promise<void> {
  const rec: PhotoRec = { id: crypto.randomUUID(), name, blob, addedAt: Date.now() };
  await run('readwrite', (s) => s.put(rec));
}

export function deletePhoto(id: string): Promise<unknown> {
  return run('readwrite', (s) => s.delete(id));
}
