import AboutHeader from '../components/about_components/aboutHeader'
import AboutBenefits from '../components/about_components/aboutBenefits'
import AboutPrinciples from '../components/about_components/aboutPrinciples'
import AboutMaterials from '../components/about_components/aboutMaterials'

const About = () => {
  return (
    <main className="flex-grow">
      <section className="bg-gray-50 dark:bg-gray-950 flex flex-col items-center py-6 transition-colors">
        <div className="flex flex-col p-5 max-w-4xl w-full items-center gap-3">
          <AboutHeader />
          <AboutBenefits />
          <div className="text-2xl font-bold text-gray-900 dark:text-gray-100 w-full mt-5">
            Our Core Principles
          </div>
          <AboutPrinciples />
          <AboutMaterials />
        </div>
      </section>
    </main>
  )
}

export default About