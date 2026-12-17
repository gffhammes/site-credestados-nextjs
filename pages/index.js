import Head from 'next/head'
import { SliderHomeHeader } from '../src/components/Home/SliderHomeHeader/SliderHomeHeader'
import QuemSomos from '../src/components/Home/QuemSomos'
import Diferenciais from '../src/components/Home/Diferenciais'

export default function Index() {
  return (
    <>
      <Head>
        <title>CredEstados</title>
      </Head>
      <main className="page__home">
        <SliderHomeHeader />
        <QuemSomos />
        <Diferenciais />
      </main>
    </>
  )
}
