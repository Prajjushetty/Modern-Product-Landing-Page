import FeatureCard from "./FeatureCard";

function Features() {
  return (
    <section className="features">
      <FeatureCard
        title="Fast Performance"
        description="Optimized for speed and efficiency."
      />
      <FeatureCard
        title="Responsive Design"
        description="Looks great on mobile and desktop."
      />
      <FeatureCard
        title="Modern UI"
        description="Clean layout with proper spacing."
      />
    </section>
  );
}

export default Features;
