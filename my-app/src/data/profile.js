import profilePhoto from '../assets/profile/profile.png';

const getAge = (birthDate) => {
  const today = new Date();
  return today.getFullYear() - birthDate.getFullYear() - (today < new Date(today.getFullYear(), birthDate.getMonth(), birthDate.getDate()));
};
const age = getAge(new Date(2006, 9, 21));

export const profile = {
    name: 'Jawad Uddin',

    greeting: "Hi there, I'm Jawad.",

    // Hero headline is split so the trailing name is a kinetic "slot"
    // that cycles name -> roles -> name. greeting kept for reference.
    greetingPrefix: "Hi there, I'm",
    heroName: 'Jawad.',

    title: 'Multidisciplinary Design Engineer',

    profilePhoto,

    introduction: [
        `I'm a ${age}-year-old Design Engineering student at Imperial College London who loves to build cool stuff, learn cool stuff, and teach cool stuff.`,
        'I have experience in CAD, programming, systems design, and visual communication, and I enjoy collaborating to bring ideas to life.',
        'I love to wear many hats, apply my skills to new contexts, and grow while lifting others around me the best I can!'
    ],

    contact: [
        'Send me your best ideas, opportunities, and cat pictures!'
    ],

    // Roles cycled by the hero kinetic slot. Shortened from the old
    // marquee list for the headline context (e.g. "Academic Rep",
    // "UK Space Design Champ"); "Muslim" and "Competitive Splatoon
    // Player" intentionally excluded here.
    heroRoles: [
        'a Design Engineer.',
        'a Video Editor.',
        'a Software Developer.',
        'a 3D-Printing Enthusiast.',
        'a Tutor.',
        'an Academic Rep.',
        'a UK Space Design Champ.'
    ],

    links: {
        github: 'https://github.com/Jawad12256',
        linkedin: 'https://www.linkedin.com/in/jawad-uddin-44332328b/',
        email: 'jawad.olavian@gmail.com'
    }
};