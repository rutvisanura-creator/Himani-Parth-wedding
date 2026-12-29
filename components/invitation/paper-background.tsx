import Image from 'next/image'

export function PaperBackground() {
  return (
    <div aria-hidden="true" className="linen-grain fixed inset-0 z-0 overflow-hidden bg-mist">
      <Image
        src="/images/background-texture.png"
        alt=""
        fill
        priority
        sizes="(min-width: 769px) 100vw"
        className="background-desktop object-cover object-top opacity-70"
      />
      <Image
        src="/images/background-mobile.png"
        alt=""
        fill
        sizes="(max-width: 768px) 100vw"
        className="background-mobile object-cover object-top"
      />
    </div>
  )
}
