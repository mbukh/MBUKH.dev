import { About } from './components/About';
import { Collapse, CollapseContent, CollapseTrigger } from './components/Collapse';
import { Header } from './components/Header';
import { Item } from './components/Item';
import { Title } from './components/Title';
import './index.css';

const App = () => {
  return (
    <main className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <Header />

      <Title iconUrl="/portrait.png" title="Moshe Bukhman">
        <p className="mb-2 text-xl text-secondary">Full Stack Developer & Cloud Engineer</p>
        <p className="mb-3 flex flex-wrap gap-x-5">
          <a className="py-1" href="mailto:mbukhman@gmail.com">
            Email
          </a>
          <a className="py-1" href="https://github.com/mbukh" target="_blank" rel="noreferrer">
            GitHub
          </a>
          <a className="py-1" href="https://linkedin.com/in/mbukhman" target="_blank" rel="noreferrer">
            LinkedIn
          </a>
        </p>
        <p>
          Devoted father of two and husband.{' '}
          <a
            className="act-photo"
            href="https://www.instagram.com/wheresmyfoodfrom_jerusalem/"
            target="_blank"
            rel="noreferrer"
          >
            <span>Photographer</span>
          </a>
          ,{' '}
          <a className="act-video" href="https://vimeo.com/moshebukhman" target="_blank" rel="noreferrer">
            videographer
          </a>
          , and{' '}
          <a className="act-tap" href="https://youtu.be/LHJWmi-sI0c" target="_blank" rel="noreferrer">
            <span>tap</span> <span>dancer</span>
          </a>
          .
        </p>
      </Title>

      <About>
        <p className="text-pretty">
          Hi, I'm Moshe. I am a full-stack software and cloud engineer with{' '}
          <strong>{new Date().getFullYear() - 2021}+ years</strong> of experience delivering <strong>scalable</strong>{' '}
          solutions, optimizing workflows and reducing costs. <strong>Problem-solver</strong> with expertise in{' '}
          <strong>TypeScript</strong>, <strong>Python</strong>, <strong>Bash</strong>, and <strong>cloud</strong> tech.{' '}
          <strong>Multilingual</strong> communicator.
        </p>
      </About>

      <Collapse withTeaser expanded>
        <h2 className="mt-16 mb-8">
          <CollapseTrigger>Skills</CollapseTrigger>
        </h2>
        <CollapseContent>
          <Item
            title="Core & AI"
            tags={['JS', 'TS', 'Node.js', 'Python', 'Bash', 'HTML', 'CSS', 'React', 'Next.js', 'NestJS', 'LangGraph']}
            shortGutter
          />
          <Item
            title="DevOps & Cloud"
            tags={['AWS', 'GCP', 'Azure', 'Kubernetes', 'Docker', 'Pulumi', 'ArgoCD', 'CI/CD pipelines', 'Airflow']}
            shortGutter
          />
          <Item
            title="Databases & APIs"
            tags={['MongoDB', 'DynamoDB', 'MySQL', 'PostgreSQL', 'Firebase', 'NoSQL/SQL', 'GraphQL', 'REST']}
            shortGutter
          />
          <Item
            title="Frontend"
            tags={['MUI', 'shadcn', 'Zustand', 'Context API', 'Responsive design', 'SVG graphics']}
            shortGutter
          />
          <Item
            title="Testing & Tools"
            tags={['Jest', 'Vitest', 'Selenium', 'Git', 'Jira', 'GitLab', 'GitHub Actions', 'Datadog', 'Auth0']}
            shortGutter
          />
          <Item
            title="Methodologies"
            tags={['TDD', 'DRY', 'SOLID', 'Agile', 'Microservices', 'Serverless']}
            shortGutter
          />
        </CollapseContent>
      </Collapse>

      <h2 className="mt-16 mb-2">Work Experience</h2>
      <p aria-hidden className="mb-8 text-sm text-secondary">
        One square is one month, one row is one year, from 2021 until today.
      </p>

      <Item
        title="Jan 2025 – present"
        months={{ from: '2025-01' }}
        link={{ href: 'https://www.parametrixinsurance.com', text: 'Cloud Engineer & Developer – Parametrix' }}
        description={
          <ul className="list-outside space-y-1 pl-5 marker:text-secondary">
            <li>Improved VM startup performance by 20% and reduced storage costs by 80%: AWS, GCP, Azure.</li>
            <li>Optimized GKE clusters, achieving 50% higher performance while using 30% fewer resources.</li>
            <li>Structured data pipelines and implemented in/out validation using Pydantic and AWS MWAA.</li>
            <li>Implemented an AWS Bedrock AI agent with API (NestJS), UI (React), Auth0, and LangGraph.</li>
          </ul>
        }
        tags={['AWS', 'GCP', 'Azure', 'Kubernetes', 'Airflow', 'Python', 'NestJS', 'React', 'LangGraph']}
      />
      <Item
        title="Oct 2023 – Jan 2025"
        months={{ from: '2023-10', to: '2025-01' }}
        link={{ href: 'https://github.com/delivops', text: 'Full Stack & DevOps Developer – Delivops' }}
        description={
          <ul className="list-outside space-y-1 pl-5 marker:text-secondary">
            <li>Architected SaaS for deployment automation with Next.js, NestJS, K8s API.</li>
            <li>Optimized AWS infrastructure with Terraform, reducing deployment times by 50%.</li>
            <li>Implemented Kubernetes GPU sharing, cutting costs by 30% and increasing performance by 50x.</li>
            <li>Developed real-time deployment notifier in Node.js, enhancing customer satisfaction.</li>
          </ul>
        }
        image={{ src: '/delivops.png', alt: 'Delivops logo' }}
        tags={['Next.js', 'NestJS', 'K8s API', 'Terraform', 'AWS']}
      />
      <Item
        title="May 2023 – present"
        months={{ from: '2023-05' }}
        link={{ href: 'https://jonni.app', text: 'Full Stack Developer – Jonni (contract)' }}
        description={
          <ul className="list-outside space-y-1 pl-5 marker:text-secondary">
            <li>Engineered financial data imports and complex forms using AWS, Node.js, React, and GraphQL.</li>
            <li>Built full-stack features for a React Native app and AWS Lambda back-office system.</li>
          </ul>
        }
        image={{ src: '/jonni.svg', alt: 'Jonni logo' }}
        tags={['AWS', 'Node.js', 'React', 'React Native', 'GraphQL']}
      />
      <Item
        title="Apr 2021 – Oct 2023"
        months={{ from: '2021-04', to: '2023-10' }}
        link={{ href: 'https://rubybot.co.il', text: 'Full Stack Developer – Ruby AI' }}
        description="Developed AI bots for Telegram and WhatsApp, and a chat UI, using Python, Docker, and Next.js."
        image={{ src: '/ruby.webp', alt: 'Rubybot logo' }}
        tags={['Python', 'Docker', 'Next.js']}
      />
      <Item
        title="Feb 2021 – Aug 2023"
        months={{ from: '2021-02', to: '2023-08' }}
        link={{ href: 'https://yaizy.io', text: 'Developer & Leading Educator – Yaizy-Algorithmica' }}
        description={
          <ul className="list-outside space-y-1 pl-5 marker:text-secondary">
            <li>Automated student setup processes, reducing onboarding time by 80%.</li>
            <li>Promoted to headmaster and improved teaching methods.</li>
          </ul>
        }
        image={{ src: '/yaizy.svg', alt: 'Yaizy logo' }}
        tags={['Python', 'Lua']}
      />
      <Item
        title="Previous Experience"
        description={
          <ul className="list-inside list-none space-y-1">
            <li>
              <img
                alt="kucherenkoalexander.com logo"
                src="/kucherenkoalexander.jpg"
                className="my-2 me-2 inline-block h-6 w-auto"
              />
              <a href="https://kucherenkoalexander.com" target="_blank" rel="noreferrer">
                kucherenkoalexander.com
              </a>
              <br />
              Automated video production, enhancing quality and speed.
            </li>
            <li>
              <img alt="abp.biz logo" src="/abp.jpeg" className="my-2 me-2 inline-block h-6 w-auto" />
              <a href="https://abp.biz" target="_blank" rel="noreferrer">
                abp.biz
              </a>
              <br />
              Managed development of 40 websites, SEO, and CMS using PHP and C# .NET.
            </li>
            <li>
              <img alt="DCom logo" src="/dcom.png" className="my-2 me-2 inline-block h-6 w-auto" />
              DCom
              <br />
              Designed VOIP networks, established an e-commerce platform, led a tech-support team.
            </li>
          </ul>
        }
      />

      <h2 className="mt-16 mb-8">Personal Projects</h2>

      <Item
        title="2023 – present"
        link={{ href: 'https://sandwicheck.app', text: 'SandwiCheck App' }}
        image={{ src: '/sandwicheck.webp', width: 914, height: 802 }}
        description={
          <>
            Full-stack MERN family meal planner.
            <ul className="list-outside space-y-1 pl-5 marker:text-secondary">
              <li>Implemented sandwich builder with dietary preferences and user management.</li>
              <li>Reduced deployment time by 90% with CI/CD using GitHub Actions and Docker.</li>
            </ul>
          </>
        }
        tags={['MERN', 'Docker', 'MongoDB', 'Node.js', 'React', 'Express', 'CI/CD']}
        bigImage
      />

      <Item
        title="2023"
        link={{ href: 'https://mbukh.github.io/Minecraft-2.5D/game.html', text: 'Minecraft 2.5D' }}
        image={{ src: '/minecraft.webp', width: 1280, height: 907 }}
        description={
          <>
            Vanilla JS tile map editor.
            <ul className="list-outside space-y-1 pl-5 marker:text-secondary">
              <li>Map generation (Perlin/Simplex noise), tile editing, zoom.</li>
              <li>Built with a custom React-inspired engine.</li>
            </ul>
          </>
        }
        tags={['Vanilla JS']}
        bigImage
      />

      <Item
        title="2023"
        link={{ href: 'https://github.com/mbukh/Proxy-Crawler-Checker', text: 'Proxy Crawler & Checker' }}
        description={
          <>
            Python CLI tool for finding anonymous proxy servers.
            <ul className="list-outside space-y-1 pl-5 marker:text-secondary">
              <li>Modular, configurable crawler (Selenium) with multithreading.</li>
            </ul>
          </>
        }
        tags={['Python', 'Selenium', 'Multithreading']}
        bigImage
      />

      <Item
        title="2023"
        link={{ href: 'https://mbukh-mini-crud-shop.netlify.app', text: 'Livero.Shop' }}
        image={{ src: '/livero.webp', width: 1280, height: 960 }}
        description="React store with CRUD that combines a read-only API and localStorage for product and category mutations."
        tags={['React', 'CRUD', 'REST', 'localStorage']}
        bigImage
      />

      <Item
        title="2023"
        link={{ href: 'https://mbukh.github.io/Roll-and-Dice-Animation-Game/', text: 'Roll and Dice Animation Game' }}
        image={{ src: '/roll-and-dice.webp', width: 1024, height: 768 }}
        description={
          <>
            A roller coaster dice game built with vanilla JS/CSS.
            <ul className="list-outside space-y-1 pl-5 marker:text-secondary">
              <li>CSS animations, real-time generated SVG graphics.</li>
              <li>Designed with the MVC model in mind.</li>
            </ul>
          </>
        }
        tags={['Vanilla JS', 'CSS', 'SVG', 'MVC']}
        bigImage
      />

      <Item
        title="2023"
        link={{ href: 'https://mbukh.github.io/Amazon-Page-Pixel-Perfecting/', text: 'Amazon Product Page' }}
        image={{ src: '/amazon.webp', width: 1024, height: 768 }}
        description="Responsive Amazon product page clone with zoom, dropdowns, and carousel."
        tags={['HTML', 'CSS', 'JS']}
        bigImage
      />

      <Item
        title="2023"
        link={{ href: 'https://mbukh.github.io/Marvel-vs-DC-Trivia-Game/', text: 'Marvel vs. DC Trivia Card Game' }}
        image={{ src: '/marvel-vs-dc.webp', width: 800, height: 441 }}
        description={
          <>
            A React heroes matching game.
            <ul className="list-outside space-y-1 pl-5 marker:text-secondary">
              <li>Swipe superheroes and supervillains with mouse or keyboard.</li>
              <li>Enjoyable animations, image preloading, and event debouncing.</li>
            </ul>
          </>
        }
        tags={['React', 'CSS', 'Animations']}
        bigImage
      />

      <h2 className="mt-16 mb-8">Education</h2>

      <Item
        title="2022 – 2023"
        link={{ href: 'https://appleseeds.org.il/en/en-home/', text: 'Appleseeds Bootcamp' }}
        description="Full Stack Advanced Course (completed with excellence)"
        shortGutter
      />
      <Item
        title="2006 – 2007"
        link={{ href: 'https://onu.edu.ua/en/', text: 'Odesa I. I. Mechnikov National University' }}
        description="M.Sc. in Network Security"
        shortGutter
      />
      <Item
        title="2002 – 2006"
        link={{ href: 'https://onu.edu.ua/en/', text: 'Odesa I. I. Mechnikov National University' }}
        description="B.Sc. in Computer Science"
        shortGutter
      />
      <Item
        title="2017 – 2021"
        link={{ href: 'https://www.hac.ac.il/en/', text: 'Hadassah Academic College' }}
        description="B.A. in Photographic Communication"
        shortGutter
      />

      <h2 className="mt-16 mb-8">Links</h2>

      <Item title="Phone" link={{ href: 'tel:+972535310485', text: '053-5310485' }} shortGutter />
      <Item title="Email" link={{ href: 'mailto:mbukhman@gmail.com', text: 'mbukhman@gmail.com' }} shortGutter />
      <Item title="GitHub" link={{ href: 'https://github.com/mbukh', text: '@mbukh' }} shortGutter />
      <Item title="LinkedIn" link={{ href: 'https://linkedin.com/in/mbukhman', text: '@mbukhman' }} shortGutter />
      <Item title="Facebook" link={{ href: 'https://facebook.com/mbukhman', text: '@mbukhman' }} shortGutter />
    </main>
  );
};

export default App;
