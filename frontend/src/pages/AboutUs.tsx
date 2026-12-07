import React, { useEffect, useRef, useState } from "react";
import type { IconType } from "react-icons";
import {
  FaBullseye,
  FaEye,
  FaUsers,
  FaBell,
  FaGlobe,
  FaPaperPlane,
  FaLinkedin,
  FaTwitter,
  FaGithub,
} from "react-icons/fa";
import {
  FaLightbulb,
  FaRocket,
  FaInfinity,
  FaShieldAlt,
  FaBrain,
  FaFirstAid,
} from "react-icons/fa";
import StoryCard from "../components/StoryCard";
import ImpactCounter from "../components/ImpactCounter";
import TeamMemberCard from "../components/TeamMemberCard";
import Section from "../components/Section";
import FeatureCard from "../components/FeatureCard";
import WorkflowStepCard from "../components/WorkflowStepCard";
import { useAboutUsData } from "../hooks/useAboutUsData";

const iconMap: { [key: string]: IconType } = {
  FaUsers,
  FaBell,
  FaGlobe,
  FaLightbulb,
  FaRocket,
  FaInfinity,
  FaShieldAlt,
  FaBrain,
  FaFirstAid,
};

const AboutUs: React.FC = () => {
  const {
    teamData,
    stories,
    impactData,
    timelineData,
    whyChooseUsData,
    workflowData,
    loading,
  } = useAboutUsData();

  const [isContactVisible, setIsContactVisible] = useState(false);
  const contactRef = useRef<HTMLElement>(null);

  useEffect(() => {
    document.title = "About Us | SafeSphere";
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsContactVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
      }
    );

    if (contactRef.current) {
      observer.observe(contactRef.current);
    }

    return () => {
      if (contactRef.current) {
        observer.unobserve(contactRef.current);
      }
    };
  }, []);

  return (
    <>
      <div className="bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center mb-24">
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              About SafePathAI
            </h1>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Leveraging technology to build a safer world, one step at a time.
              Discover our mission, our people, and our impact.
            </p>
          </div>

          {/* Mission & Vision Section */}
          <Section title="Our Mission & Vision">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-8 rounded-2xl bg-white dark:bg-gray-800/50 shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 border border-gray-200 dark:border-gray-700">
                <FaBullseye className="text-4xl text-primary mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                  Our Mission
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  To empower individuals with intelligent, real-time safety
                  assistance, providing peace of mind and fostering secure
                  communities through cutting-edge AI technology.
                </p>
              </div>
              <div className="p-8 rounded-2xl bg-white dark:bg-gray-800/50 shadow-lg hover:shadow-xl hover:scale-[1.02] transition-all duration-300 border border-gray-200 dark:border-gray-700">
                <FaEye className="text-4xl text-secondary mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                  Our Vision
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  To create a world where personal safety is a universal right,
                  not a luxury, by making proactive, AI-driven protection
                  accessible and seamlessly integrated into daily life.
                </p>
              </div>
            </div>
          </Section>

          {/* People's Stories Section */}

          {/* Our Impact Section */}

          {/* Why Choose Us Section */}
          <Section title="Why Choose SafePathAI?">
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {loading ? (
                <p className="text-center text-gray-500 dark:text-gray-400 col-span-3">
                  Loading reasons...
                </p>
              ) : (
                whyChooseUsData.map((item) => {
                  const Icon = iconMap[item.icon];
                  return Icon ? (
                    <FeatureCard
                      key={item.id}
                      icon={Icon}
                      title={item.title}
                      description={item.description}
                    />
                  ) : null;
                })
              )}
            </div>
          </Section>

          {/* Workflow Section */}
          <Section title="How It Works">
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {loading ? (
                <p className="text-center text-gray-500 dark:text-gray-400 col-span-3">
                  Loading steps...
                </p>
              ) : (
                workflowData.map((step) => (
                  <WorkflowStepCard key={step.step} {...step} />
                ))
              )}
            </div>
          </Section>

          {/* Get in Touch Section */}
          
        </div>
      </div>
    </>
  );
};

export default AboutUs;