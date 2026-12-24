import React from 'react';
import Section from './Section';

const Profile = () => (
    <Section id="profile" label="Profile" className="flex max-w-[680px] flex-col gap-4">
        <p className="text-[19px] leading-normal tracking-[-0.01em] [text-wrap:pretty] md:text-[22px]">
            I work mostly on the server side: modelling data in MySQL, writing Spring Boot services around it, and
            keeping them secure with Spring Security, BCrypt and JWT. React puts those APIs in front of people.
        </p>
        <p className="text-[15px] leading-[1.7] text-body [text-wrap:pretty] md:text-base">
            I care about the fundamentals — object-oriented design, data structures and algorithms, and the full
            development lifecycle — because they keep code reliable as it grows. I'm looking for an entry-level
            role on a team that ships backend software.
        </p>
    </Section>
);

export default Profile;
