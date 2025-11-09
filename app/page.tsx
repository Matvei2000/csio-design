import Image from "next/image";
import Header from "./components/header"
import Hero from "./components/hero_block"
import CreativeBlock from "@/app/components/CreativeBlock";
import Skills from "@/app/components/Skills";
import ProgramSteps from '@/app/components/ProgramSteps';
import WhyTry from '@/app/components/WhyTry';
import EasyBlock from '@/app/components/EasyBlock';
import Faq from '@/app/components/Faq';
import SignupForm from '@/app/components/SignupForm';
import Footer from '@/app/components/Footer';

export default function Home() {
  return (
 <html lang="ru">
      <body>
        <Header/>
        <Hero/>
        <CreativeBlock/>
        <Skills/>
        <ProgramSteps/>
        <WhyTry/>
        <EasyBlock/>
        <Faq/>
        <SignupForm/>
        <Footer/>
      </body>
    </html>

    )
  }
