import { useEffect, useState } from 'react'

export default function HomePage() {
  const [image, setImage] = useState()
  async function download() {
    const response = await fetch('https://dog.ceo/api/breeds/image/random')
    const data = await response.json()
    setImage(data.message)
  }
  useEffect(() => {
    download()
  }, [])
  if (!image) {
    return <h1>Loading...</h1>
  }
  return (
    <>
      <button onClick={download}>New Image</button>
      <img src={image} alt="A Random Dog" />
    </>
  )
}