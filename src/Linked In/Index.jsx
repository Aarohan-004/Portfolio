import { About } from "./components/About";
import { Analytics } from "./components/Analytics";
import { Contact } from "./components/Contact";
import { Education } from "./components/Education";
import { Experience } from "./components/Experience";
import { Header } from "./components/Header";
import { Language } from "./components/Language";
import { ProfileHeader } from "./components/ProfileHeader";
import { Projects } from "./components/Projects";
import { Skills } from "./components/Skills";
import Data from './data.json';
export default function Index() {
  return (
    <div className="bg-gray-100">
      <Header />
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <ProfileHeader data={Data} />
            <About about={Data.about} />
            <Experience experience={Data.experience} location={Data.contactinfo.location} />
            <Education education={Data.education} />
            <Skills skills={Data.skills} />
            <Projects projects={Data.projects} />
          </div>
          <div className="space-y-6">
            <Contact contactinfo={Data.contactinfo} />
            <Language languages={Data.languages} />
            <Analytics />
          </div>
        </div>
      </div>
    </div>
  );
}