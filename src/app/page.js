export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-6 py-10">
      <header className="mb-8">
        <h1 className="text-4xl font-bold">Andrew Dominguez</h1>
        <p className="text-gray-600">
          University of South Florida Student
        </p>
      </header>

      <section className="border-t pt-6">
        <h2 className="text-2xl font-semibold mb-2">Objective</h2>
        <p>
          Motivated undergraduate student at the University of South Florida
          pursuing a bachelor's degree and developing skills in technology,
          problem-solving, and data analysis.
        </p>
      </section>

      <section className="border-t pt-6 mt-6">
        <h2 className="text-2xl font-semibold mb-2">Education</h2>
        <p>University of South Florida</p>
        <p>Bachelor&apos;s Degree</p>
        <p className="text-gray-600">Expected Graduation: Fall 2026</p>
      </section>

      <section className="border-t pt-6 mt-6">
        <h2 className="text-2xl font-semibold mb-2">Relevant Coursework</h2>
        <ul className="list-disc pl-6">
          <li>Information Technology</li>
          <li>Business Analytics</li>
          <li>Database Systems</li>
          <li>Project Management</li>
        </ul>
      </section>

      <section className="border-t pt-6 mt-6">
        <h2 className="text-2xl font-semibold mb-2">Projects</h2>
        <ul className="list-disc pl-6">
          <li>Resume Website using Next.js and Tailwind CSS</li>
          <li>Data Analysis Coursework Projects</li>
          <li>Database Design and Query Exercises</li>
        </ul>
      </section>

      <section className="border-t pt-6 mt-6">
        <h2 className="text-2xl font-semibold mb-2">Skills</h2>
        <ul className="list-disc pl-6">
          <li>Microsoft Excel</li>
          <li>Google Workspace</li>
          <li>HTML</li>
          <li>CSS</li>
          <li>JavaScript</li>
          <li>Problem Solving</li>
          <li>Communication</li>
          <li>Team Collaboration</li>
        </ul>
      </section>

      <footer className="border-t pt-6 mt-8 text-sm text-gray-500">
        Resume Website Project
      </footer>
    </main>
  );
}