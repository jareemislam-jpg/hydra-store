import PrinciplesComponent from './principles_components/principles'

const AboutPrinciples: any = () => {
  return (
    <div className="flex flex-col lg:flex-row gap-3 w-full">
      <PrinciplesComponent
        emoji="🕑"
        text1="Precision Engineering"
        text2="Single-block CNC-milled 6063 aerospace aluminum, custom beryllium acoustic drivers, and Swiss micro-tolerances deliver unmatched tactile feedback and responsiveness."
      />

      <PrinciplesComponent
        emoji="🤍"
        text1="Human-Centric Warmth"
        text2="We introduce tactile merino wool, non-slip organic cork, and warm amber light rings that transform cold desk electronics into inviting, comforting objects of joy."
      />

      <PrinciplesComponent
        emoji="🔁"
        text1="Radical Longevity"
        text2="Modular assembly, zero planned obsolescence, and FSC-certified plastic-free pulp packaging. Every piece is engineered to last for decades, not fiscal quarters."
      />
    </div>
  )
}

export default AboutPrinciples