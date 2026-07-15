import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-zinc-50 font-sans">
      <header className="fixed top-0 bg-[#030213] w-full h-16 md:h-20 flex items-center justify-between px-4 md:px-8">
        {/* Logo */}
        <div className="flex items-center">
          <Image
            src="/logo-lvff.png"
            alt="Logo da empresa de consultoria LVFF"
            width={120}
            height={40}
            priority
          />
        </div>

        {/* Navbar */}
        <nav className="flex flex-row space-x-4 md:space-x-8 text-white text-xs md:text-sm lg:text-base">
          <a href="#services">Services</a>
          {/* <a href="#why">Us</a> */}
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section
        id="about"
        className=" scroll-mt-[50vh] flex flex-col items-center justify-center bg-linear-to-b from-[#030213] via-[#030213]/95 to-[#030213]/90 text-white text-center h-[50vh] md:h-[80vh] lg:h-[80vh]"
      >
        {/* Badge 
        <div className="mb-4 md:mb-6">
          <span className="inline-block bg-[#ffffff]/10 text-white text-xs md:text-sm px-3 md:px-4 py-1.5 md:py-2 rounded-full border-">
            Trusted by leading enterprises worldwide
          </span>
        </div>
        */}

        {/* Heading */}
        <h1 className="text-xl md:text-3xl lg:text-4xl font-bold max-w-2xl md:max-w-3xl mb-3 md:mb-4">
          Enterprise Infrastructure & Security Solutions for Modern Businesses
        </h1>

        {/* Subtext */}
        <p className="text-xs md:text-sm lg:text-base max-w-md md:max-w-2xl mb-6 md:mb-8 #ffffff opacity-80">
          We provide comprehensive IT consultancy services, delivering robust
          infrastructure, advanced security, and cutting-edge web application
          solutions tailored to your business needs.
        </p>

        {/* Buttons */}
        <div className="flex flex-col md:flex-row gap-3 md:gap-4">
          <button className="bg-white hover:bg-yellow-50 transition px-4 md:px-6 py-2 md:py-3 rounded-md font-semibold text-xs md:text-sm text-[#030213]">
            Get Started →
          </button>
          <button className="bg-white/0 border-2 text-[#ffffff] hover:bg-gray-100/10 transition px-4 md:px-6 py-2 md:py-3 rounded-md font-semibold text-xs md:text-sm">
            Schedule Consultation
          </button>
        </div>
      </section>

      <section
        id="services"
        className="flex flex-col items-center justify-center bg-white text-gray-900 h-[170vh] md:h-[90vh] lg:h-[90vh]"
      >
        {/* Título */}
        <h2 className="text-2xl md:text-3xl font-bold mb-4 text-center">
          Our Services
        </h2>
        <p className="text-sm md:text-base max-w-2xl text-center mb-12">
          Comprehensive IT solutions designed to empower your business with
          reliability, security, and innovation
        </p>

        {/* Grid de serviços */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 w-full max-w-6xl">
          {/* Infrastructure Solutions */}
          <div className="flex flex-col items-center text-center p-6 bg-zinc-50 rounded-lg shadow hover:shadow-md transition border border-[#030213]/20">
            <div className="mb-4">
              {/* Ícone placeholder */}
              <span className="inline-block w-15 h-15 bg-[#030213]/10 rounded-full">
                <Image
                  src="/server.png"
                  alt="Logo da empresa de consultoria LVFF"
                  width={240}
                  height={80}
                  priority
                />
              </span>
            </div>
            <h3 className="text-lg font-semibold mb-2">
              Infrastructure Solutions
            </h3>
            <p className="text-sm text-[#717182]">
              Scalable cloud infrastructure, server management, and network
              optimization to keep your business running smoothly 24/7.
            </p>
          </div>

          {/* Cybersecurity */}
          <div className="flex flex-col items-center text-center p-6 bg-zinc-50 rounded-lg shadow hover:shadow-md transition border border-[#030213]/20">
            <div className="mb-4">
              <span className="inline-block w-15 h-15 bg-[#030213]/10 rounded-full">
                <Image
                  src="/shield.png"
                  alt="Logo da empresa de consultoria LVFF"
                  width={240}
                  height={80}
                  priority
                />
              </span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Cybersecurity</h3>
            <p className="text-sm text-[#717182]">
              Comprehensive security audits, threat monitoring, and advanced
              protection against evolving cyber threats.
            </p>
          </div>

          {/* Web Applications */}
          <div className="flex flex-col items-center text-center p-6 bg-zinc-50 rounded-lg shadow hover:shadow-md transition border border-[#030213]/20">
            <div className="mb-4">
              <span className="inline-block w-15 h-15 bg-[#030213]/10 rounded-full p-4">
                <Image
                  src="/world.png"
                  alt="Logo da empresa de consultoria LVFF"
                  width={240}
                  height={80}
                  priority
                />
              </span>
            </div>
            <h3 className="text-lg font-semibold mb-2">Web Applications</h3>
            <p className="text-sm text-[#717182]">
              Custom web application development, modernization, and maintenance
              with cutting-edge technologies.
            </p>
          </div>

          {/* IT Consultancy */}
          <div className="flex flex-col items-center text-center p-6 bg-zinc-50 rounded-lg shadow hover:shadow-md transition border border-[#030213]/20">
            <div className="mb-4">
              <span className="inline-block w-15 h-15 bg-[#030213]/10 rounded-full p-4">
                <Image
                  src="/headset.png"
                  alt="Logo da empresa de consultoria LVFF"
                  width={240}
                  height={80}
                  priority
                />
              </span>
            </div>
            <h3 className="text-lg font-semibold mb-2">IT Consultancy</h3>
            <p className="text-sm text-[#717182]">
              Strategic IT planning, digital transformation guidance, and expert
              advice to align technology with business goals.
            </p>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="bg-[#030213] text-white px-6 md:px-12 py-16 h-[150vh] md:h-[80vh] lg:h-[80vh] pt-20"
      >
        {/* Call to Action */}
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">
            Ready to Transform Your IT Infrastructure?
          </h2>
          <p className="text-sm md:text-base max-w-2xl mx-auto mb-6 text-[#ffffff]/80">
            Let us discuss how our expertise can help secure and scale your
            business operations.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <a
              className="flex items-center gap-2 bg-white hover:bg-yellow-50 px-6 py-3 rounded-md font-semibold text-[#030213]"
              href="mailto:luiz.henrique.vaz03@gmail.com?subject=Orçamento&body=Olá!%20Gostaria%20de%20um%20orçamento."
            >
              ✉ Contact Us - Email
            </a>

            <a
              href="https://wa.me/5531996666240?text=Olá!%20Gostaria%20de%20um%20orçamento."
              className="flex items-center gap-2 bg-white text-[#030213] hover:bg-gray-100 px-6 py-3 rounded-md font-semibold"
            >
              📞 WhatsApp
            </a>
          </div>
        </div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-sm pt-8">
          {/* LVFF Consulting */}
          <div>
            <h3 className="font-semibold mb-3">LVFF Consulting</h3>
            <p className="text-[#ffffff]/80">
              Enterprise infrastructure and security solutions you can trust.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold mb-3">Services</h3>
            <ul className="space-y-2 text-[#ffffff]/80">
              <li>Infrastructure</li>
              <li>Security</li>
              <li>Web Applications</li>
              <li>Consultancy</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold mb-3">Company</h3>
            <div className="space-y-2 text-[#ffffff]/80">
              <li><a href="#about">About Us</a></li>
              <li><a href="#services">Services</a></li>
              <li><a href="#contact">Contact</a></li>
            </div>
          </div>

          {/* Connect */}
          <div>
            <h3 className="font-semibold mb-3">Connect</h3>
            <div className="flex gap-4 text-[#ffffff]/80">
              <a href="https://www.linkedin.com/in/luiz-henrique-vaz-ba6b46234/?locale=en">LinkedIn</a>
            </div>
          </div>
        </div>
      </section>

      <div className="bg-[#030213] text-gray-400 py-6">
        {/* Linha centralizada */}
        <div className="mx-auto w-[90vw] border-t border-gray-600 mb-4"></div>

        {/* Texto de copyright */}
        <p className="text-center text-sm p-10 text-[#ffffff]/80">
          © 2026 LVFF Consulting. All rights reserved.
        </p>
      </div>
    </div>
  );
}
