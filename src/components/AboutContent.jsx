export default function AboutContent({ content }) {
  return (
    <div>
      <h3 className="text-xl font-bold mb-6">ABOUT ME</h3>
      <div className="prose prose-gray max-w-none space-y-4 text-sm leading-relaxed">
        {content.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>
    </div>
  );
}
