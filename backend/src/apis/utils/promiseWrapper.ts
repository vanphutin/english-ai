export const promisify = <T, Args extends any[]>(
  fn: (...args: [...Args, (err: Error | null, result: T) => void]) => void
) => {
  return (...args: Args): Promise<T> => {
    return new Promise((resolve, reject) => {
      fn(...args, (err: Error | null, result: T) => {
        if (err) return reject(err)
        resolve(result)
      })
    })
  }
}
