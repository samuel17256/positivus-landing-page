import CtaButton from './buttons/CtaButton'

export const Cta = () => {
  return (
    <div className="bg-gray-200 flex items-center relative py-16 px-10 rounded-4xl mx-auto max-w-7xl mt-16">
        <div className="max-w-lg flex flex-col gap-6">
            <h2 className="text-xl font-medium">Lets make things happen</h2>
            <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Alias, assumenda Lorem ipsum dolor sit..</p>
            <CtaButton />
        </div>
        <div>
          <img src="./Frame 19.png" alt="cta-image" className="absolute right-3 -bottom-3.5 h-80"/>
        </div>
    </div>
  )
}

export default Cta;