import Header from './components/Header'
import Section from './components/Section'
import Footer from './components/Footer'
function App() {

  return (
    <>
      <Header
        title='Site'
        menu='Novo Menu'
        links='Social Media'
      />
      <Section>
        {/* Children*/}
        <div className='container flex justify-center items-center'>Hello</div>
      </Section>
      <Section>
        <div className='container flex justify-between items-center'>
          <div>Card01</div>
          <div>Card02</div>
          <div>Card03</div>
        </div>
      </Section>

<Footer>

  <div className='font-bold'>Footer</div>
</Footer>

    </>
  )
}

export default App
