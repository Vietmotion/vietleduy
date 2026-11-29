// Menu functionality
const menuButton = document.getElementById('menuButton');
const fullscreenMenu = document.getElementById('fullscreenMenu');
const closeMenu = document.getElementById('closeMenu');
const navLinks = document.querySelectorAll('.nav-link');
const blogSearchInput = document.getElementById('blogSearchInput');
const blogTagButtons = document.querySelectorAll('.blog-tag');
const blogCards = document.querySelectorAll('#blog .blog-card');
const blogNoResults = document.getElementById('blogNoResults');
const themeToggle = document.getElementById('themeToggle');
const languageToggle = document.getElementById('languageToggle');
const originalDocumentTitle = document.title;
const chapterRack = document.getElementById('chapterRack');
const chapterStoryPanel = document.getElementById('chapterStoryPanel');
const chapterStoryKicker = document.getElementById('chapterStoryKicker');
const chapterStoryTitle = document.getElementById('chapterStoryTitle');
const chapterStoryLead = document.getElementById('chapterStoryLead');
const chapterStoryBody = document.getElementById('chapterStoryBody');
const chapterStoryLock = document.getElementById('chapterStoryLock');
const prevChapterButton = document.getElementById('prevChapter');
const nextChapterButton = document.getElementById('nextChapter');
const chapterSelectSection = document.getElementById('chapterSelect');
const moveUpButton = document.getElementById('moveUpButton');
const artVinylButtons = Array.from(document.querySelectorAll('.art-vinyl-piece'));
const artSelectedTitle = document.getElementById('artSelectedTitle');
const artSelectedMeta = document.getElementById('artSelectedMeta');
const artSelectedDescription = document.getElementById('artSelectedDescription');
const artSelectedTags = document.getElementById('artSelectedTags');
const artSelectedImage = document.getElementById('artSelectedImage');
const artSelectedVideo = document.getElementById('artSelectedVideo');
const artVideoError = document.getElementById('artVideoError');
const artTurntableVisual = document.getElementById('artTurntableVisual');
const artVinylStack = document.getElementById('artVinylStack');
const artFullviewButton = document.getElementById('artFullviewButton');
const artModal = document.getElementById('artModal');
const artModalClose = document.getElementById('artModalClose');
const artModalImage = document.getElementById('artModalImage');
const artModalCaption = document.getElementById('artModalCaption');

let currentArtId = 'music-box';
let currentLanguage = localStorage.getItem('vld-language') === 'vi' ? 'vi' : 'en';
const siteTranslations = window.VLD_TRANSLATIONS || {};
const originalTextNodes = new WeakMap();
const originalAttributes = new WeakMap();

function normalizeTranslationKey(value) {
    return value.replace(/\s+/g, ' ').trim();
}

function translateSite(root = document) {
    const isVietnamese = currentLanguage === 'vi';
    document.documentElement.lang = currentLanguage;
    document.body.dataset.language = currentLanguage;
    document.title = isVietnamese
        ? (siteTranslations[originalDocumentTitle] || originalDocumentTitle)
        : originalDocumentTitle;

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let textNode;
    while ((textNode = walker.nextNode())) {
        if (textNode.parentElement?.closest('#languageToggle, script, style, noscript')) {
            continue;
        }

        if (!originalTextNodes.has(textNode)) {
            originalTextNodes.set(textNode, textNode.nodeValue);
        } else {
            const savedText = originalTextNodes.get(textNode) || '';
            const savedTranslation = siteTranslations[normalizeTranslationKey(savedText)];
            if (textNode.nodeValue !== savedText && textNode.nodeValue !== savedTranslation) {
                originalTextNodes.set(textNode, textNode.nodeValue);
            }
        }

        const originalText = originalTextNodes.get(textNode) || '';
        const key = normalizeTranslationKey(originalText);
        if (!key) {
            continue;
        }

        const translatedText = isVietnamese ? siteTranslations[key] : null;
        if (translatedText) {
            const leadingWhitespace = originalText.match(/^\s*/)?.[0] || '';
            const trailingWhitespace = originalText.match(/\s*$/)?.[0] || '';
            textNode.nodeValue = `${leadingWhitespace}${translatedText}${trailingWhitespace}`;
        } else if (!isVietnamese) {
            textNode.nodeValue = originalText;
        }
    }

    const elements = root.nodeType === Node.ELEMENT_NODE
        ? [root, ...root.querySelectorAll('*')]
        : [...root.querySelectorAll('*')];
    const translatableAttributes = ['aria-label', 'placeholder', 'title', 'alt'];

    elements.forEach(element => {
        if (element === languageToggle) {
            return;
        }

        let savedAttributes = originalAttributes.get(element);
        if (!savedAttributes) {
            savedAttributes = new Map();
            originalAttributes.set(element, savedAttributes);
        }

        translatableAttributes.forEach(attribute => {
            if (!element.hasAttribute(attribute)) {
                return;
            }

            if (!savedAttributes.has(attribute)) {
                savedAttributes.set(attribute, element.getAttribute(attribute));
            } else {
                const savedValue = savedAttributes.get(attribute);
                const savedTranslation = siteTranslations[normalizeTranslationKey(savedValue)];
                const currentValue = element.getAttribute(attribute);
                if (currentValue !== savedValue && currentValue !== savedTranslation) {
                    savedAttributes.set(attribute, currentValue);
                }
            }

            const originalValue = savedAttributes.get(attribute);
            const key = normalizeTranslationKey(originalValue);
            const translatedValue = isVietnamese ? siteTranslations[key] : null;
            if (translatedValue) {
                element.setAttribute(attribute, translatedValue);
            } else if (!isVietnamese) {
                element.setAttribute(attribute, originalValue);
            }
        });
    });

    if (languageToggle) {
        languageToggle.textContent = isVietnamese ? 'Vie' : 'Eng';
        languageToggle.setAttribute('aria-label', isVietnamese ? 'Chuyển sang tiếng Anh' : 'Switch to Vietnamese');
        languageToggle.title = isVietnamese ? 'Chuyển sang tiếng Anh' : 'Switch to Vietnamese';
    }
}

const artPieces = {
    'music-box': {
        title: 'Music Box',
        type: 'Motion',
        meta: 'Motion',
        description: [
            'Music Box is a personal 3D animation project built around a wooden box that opens to reveal a miniature world of sound and motion. Its parts emerge, assemble, and move to the music, surrounded by aged wood, brass surfaces, and warm light.',
            'The project explores procedural workflows in Houdini, from modeling and material creation to a blooming flower and a music-box mechanism with pins arranged from MIDI data. Rendering was completed in Karma, with compositing in Fusion.',
            'What began as a simple lid-opening experiment grew into an exploration of the complete 3D production process, bringing technical details together to capture the curiosity of watching a small, intricate object come to life.',
        ],
        video: 'art/music-box-web.mp4',
        coverImage: 'art/Houdini Music Box-thumbnail.jpg',
        tags: ['Motion', '3D Art'],
    },
    'mid-autumn-lion-dance': {
        title: 'Mid-Autumn Lion Dance',
        type: 'Painting',
        meta: 'Painting · 2026',
        description: 'This piece brings me back to childhood Mid-Autumn nights, glowing with lanterns and alive with the sound and excitement of lion dances. Back then, before screens and distractions filled so much of our time, the magic was simply being there together.',
        image: 'art/2026 Mua Lan Trung Thu.png',
        alt: 'A lion dance beneath lanterns and fireworks',
        tags: ['Painting', 'Mid-Autumn', 'Lion Dance'],
    },
    'lola-trip': {
        title: 'Lola Trip',
        type: '3D Art',
        meta: 'Featured 3D work · 2026',
        description: 'Inspired by the flying car in Harry Potter, Lola Trip imagines a journey where an ordinary car takes flight into a strange and unexpected world.',
        image: 'art/Lola Trip.png',
        coverImage: 'art/Lola Trip.png',
        alt: 'Lola Trip 3D artwork',
        tags: ['3D Art', 'Featured', 'Lola Trip'],
        background: 'radial-gradient(circle at 25% 15%, rgba(255, 255, 255, 0.34), transparent 28%), radial-gradient(circle at 70% 20%, rgba(255, 170, 100, 0.2), transparent 22%), linear-gradient(135deg, rgba(192, 129, 76, 0.94), rgba(124, 70, 36, 0.96))',
    },
    'painting-01': {
        title: 'Room of Shelby',
        type: '3D Art',
        meta: '3D interior scene · 2026',
        description: 'Room of Shelby is a small tribute to the atmosphere of Peaky Blinders, created after spending some time in the world of the Shelby family.',
        image: 'art/Room of Shelby 16x9.png',
        coverImage: 'art/Room of Shelby 16x9.png',
        tags: ['3D Art', 'Interior', 'Cinematic'],
        background: 'radial-gradient(circle at 25% 18%, rgba(255, 232, 188, 0.45), transparent 24%), linear-gradient(135deg, rgba(143, 90, 42, 0.96), rgba(204, 137, 84, 0.92))',
    },
    'digital-01': {
        title: 'Omni Warrior',
        type: '3D Art',
        meta: 'Character concept render · 2026',
        description: 'Omni Warrior is a glimpse of a theme I would like to explore further: the encounters and tensions between humans, AI, and humanoids. Perhaps this is the beginning of a series.',
        image: 'art/Omni Warrior.png',
        coverImage: 'art/Omni Warrior.png',
        tags: ['3D Art', 'Character', 'Concept'],
        background: 'radial-gradient(circle at 20% 18%, rgba(82, 211, 255, 0.45), transparent 24%), radial-gradient(circle at 82% 25%, rgba(170, 122, 255, 0.38), transparent 24%), linear-gradient(135deg, rgba(28, 34, 64, 0.98), rgba(60, 100, 180, 0.84))',
    },
    'motion-01': {
        title: 'Temple of Anubis',
        type: '3D Art',
        meta: 'Environment render · 2022',
        description: 'Inspired by Anubis, the ancient Egyptian god associated with the dead and the journey to the afterlife, this temple imagines a place where the monumental and the mysterious meet. A quiet threshold between worlds, watched over by an ancient presence.',
        image: 'art/2022-Temple of Anubis.png',
        coverImage: 'art/2022-Temple of Anubis.png',
        tags: ['3D Art', 'Environment', 'Anubis'],
        background: 'radial-gradient(circle at 22% 18%, rgba(165, 255, 228, 0.35), transparent 24%), radial-gradient(circle at 80% 30%, rgba(98, 163, 255, 0.36), transparent 24%), linear-gradient(135deg, rgba(5, 18, 27, 0.98), rgba(32, 105, 119, 0.84))',
    },
    '3d-02': {
        title: 'Dune Monster',
        type: '3D Art',
        meta: 'Creature concept render · 2025',
        description: 'Giant monsters both frighten and fascinate me. Dune Monster is one way of exploring that feeling, and probably not the last giant creature to appear in my work.',
        image: 'art/Dune monster_2025.png',
        coverImage: 'art/Dune monster_2025.png',
        tags: ['3D Art', 'Creature', 'Concept'],
        background: 'radial-gradient(circle at 26% 20%, rgba(255, 210, 150, 0.42), transparent 24%), linear-gradient(135deg, rgba(72, 48, 98, 0.96), rgba(174, 118, 79, 0.88))',
    },
    'painting-02': {
        title: 'Too Much Vaping Today',
        type: '3D Art',
        meta: 'Character scene render · 2026',
        description: 'No big story behind this one. Just an experiment with color, mood, and a little too much vapor.',
        image: 'art/ToMuch Vaping Today.png',
        coverImage: 'art/ToMuch Vaping Today.png',
        tags: ['3D Art', 'Scene', 'Character'],
        background: 'radial-gradient(circle at 18% 18%, rgba(240, 209, 147, 0.42), transparent 24%), linear-gradient(135deg, rgba(100, 67, 44, 0.96), rgba(201, 132, 92, 0.88))',
    },
    'digital-02': {
        title: 'Digital Study 02',
        type: 'Digital Painting',
        meta: 'Digital piece · coming later',
        description: 'A second digital lane for sharper studies or stylized illustrations.',
        image: 'art/2022-Temple of Anubis.png',
        coverImage: 'art/2022-Temple of Anubis.png',
        tags: ['Digital', 'Illustration', 'Study'],
        background: 'radial-gradient(circle at 18% 22%, rgba(99, 243, 255, 0.36), transparent 24%), linear-gradient(135deg, rgba(19, 29, 51, 0.98), rgba(96, 92, 200, 0.84))',
    },
    'motion-02': {
        title: 'Motion Loop 02',
        type: 'Motion',
        meta: 'Moving image · coming later',
        description: 'A second motion slot for another short animated piece.',
        image: 'art/Lola Trip.png',
        coverImage: 'art/Lola Trip.png',
        tags: ['Motion', 'Animation', 'Loop'],
        background: 'radial-gradient(circle at 20% 18%, rgba(180, 255, 230, 0.32), transparent 24%), linear-gradient(135deg, rgba(8, 19, 28, 0.98), rgba(55, 137, 158, 0.84))',
    },
    '3d-03': {
        title: '3D Project 03',
        type: '3D Art',
        meta: '3D render · coming later',
        description: 'A third 3D slot for when you add another strong render.',
        image: 'art/Omni Warrior.png',
        coverImage: 'art/Omni Warrior.png',
        tags: ['3D Art', 'Render', 'Coming soon'],
        background: 'radial-gradient(circle at 24% 18%, rgba(255, 215, 160, 0.4), transparent 24%), linear-gradient(135deg, rgba(89, 58, 36, 0.96), rgba(180, 111, 72, 0.88))',
    },
    'reserved-10': {
        title: 'Reserved 10',
        type: 'Open slot',
        meta: 'Reserved for later',
        description: 'Leave this one open for the next standout piece that deserves a place in the stack.',
        image: 'art/Room of Shelby 16x9.png',
        coverImage: 'art/Room of Shelby 16x9.png',
        tags: ['Reserved', 'Open slot'],
        background: 'radial-gradient(circle at 24% 18%, rgba(255, 255, 255, 0.18), transparent 22%), linear-gradient(135deg, rgba(16, 19, 24, 0.98), rgba(71, 74, 80, 0.86))',
    },
};

artVinylButtons.forEach((button, index) => {
    const piece = artPieces[button.dataset.artId];
    if (!piece) {
        return;
    }

    button.style.setProperty('--sleeve-order', String(artVinylButtons.length - index));
    const coverImage = piece.coverImage || piece.image;
    if (coverImage) {
        button.style.setProperty('--vinyl-cover', `url("${coverImage}")`);
    }
});

const chapterData = {
    1: {
        title: 'Childhood',
        kicker: 'Chapter 01',
        lead: 'I was born in Da Lat, the cold and beautiful mountain city that I still think of as one of the best places in Vietnam.',
        bodyBlocks: [
            {
                type: 'paragraph',
                text: 'Back then, life moved slowly. The city was quiet, the mornings were cold, and sometimes I could see my own breath in the air on the way to school. There was no big dream in my head yet. No clear direction. Just a little kid growing up among the hills, going to school in the morning, walking home in the afternoon, living a life that did not seem very different from anyone else\'s.',
            },
            {
                type: 'image',
                src: 'img/childhood.jpg',
                alt: 'Viet Le Duy childhood photo in Da Lat',
                caption: 'A childhood memory from Da Lat.',
            },
            {
                type: 'paragraph',
                text: 'But maybe some things were already being planted quietly.',
            },
            {
                type: 'paragraph',
                text: 'When I was around four or five, my uncle was living at my grandfather\'s house while studying in Da Lat. He had a computer. I did not know it at the time, but having the chance to touch a computer that early was something rare. It opened a small door. Maybe that was one of the reasons I later became a little faster with computers, technology, and all the strange creative things that could happen on a screen.',
            },
            {
                type: 'paragraph',
                text: 'There was also art in the family, even if nobody called it that so loudly.',
            },
            {
                type: 'paragraph',
                text: 'My father was a photographer. He would go out to take pictures for tourists visiting Da Lat, sometimes going to hotels and calling clients down for their photos. Back then, not everyone had a camera. A photograph still felt like something special, something worth dressing up for, something worth keeping.',
            },
            {
                type: 'paragraph',
                text: 'My grandfather had his own kind of art too. He did pyrography, drawing with fire on wood. I still remember some of his works being really beautiful. Sadly, we did not keep them. They now exist only in memory, like smoke from something once burning.',
            },
            {
                type: 'paragraph',
                text: 'Later, my family opened a computer game shop. A few years after that, when the internet arrived, it became an internet game shop. The business was not very successful and eventually stopped when I was in second grade. But during that time, something important had already happened.',
            },
            {
                type: 'paragraph',
                text: 'I played games. I used Yahoo. I touched the early internet when it still felt like a secret universe. I started to feel the joy of making, discovering, and playing with cool things.',
            },
            {
                type: 'paragraph',
                text: 'It was not yet anything with a name.',
            },
            {
                type: 'paragraph',
                text: 'It was not yet something I could explain.',
            },
            {
                type: 'paragraph',
                text: 'It was not yet a career.',
            },
            {
                type: 'paragraph',
                text: 'It was just a cold city, a small kid, a family full of quiet art, and a computer screen glowing somewhere in the early years.',
            },
            {
                type: 'paragraph',
                text: 'That was where the first chapter began.',
            },
        ],
    },
    2: {
        title: 'The Young Eager Boiz',
        kicker: 'Chapter 02',
        lead: 'As I grew up, I still did not really know what I liked, who I wanted to become, or where I was heading.',
        bodyBlocks: [
            {
                type: 'paragraph',
                text: 'My family was running an internet shop at the time, so games and computers were already part of my daily life. But somehow, that made gaming feel almost normal to me. It was fun, but it was not the thing that lit the whole room on fire.',
            },
            {
                type: 'paragraph',
                text: 'Then something else appeared.',
            },
            {
                type: 'image',
                src: 'img/viethiphop9.jpg',
                alt: 'Early schoolyard hip hop energy',
                caption: 'The first pull toward movement.',
            },
            {
                type: 'paragraph',
                text: 'My first year of third grade was not exactly great in terms of studying. But one day, in the school backyard, I saw some older guys doing handstands and windmills. I had no idea what it was. I just knew it looked impossible, and therefore, extremely cool.',
            },
            {
                type: 'paragraph',
                text: 'I spent entire break times standing there, watching them practice.',
            },
            {
                type: 'paragraph',
                text: 'Until one day, I asked to join.',
            },
            {
                type: 'paragraph',
                text: 'That small question opened another door.',
            },
            {
                type: 'paragraph',
                text: 'Around that time, I found a video of Last For One performing at BOTY 2005. I still watch that showcase even now. The movement, the teamwork, the music, the wild tricks, the way everyone moved together with so much energy. Something in that video hit me hard. It pulled me into the world of b-boying before I even fully understood what that world was.',
            },
            {
                type: 'image',
                src: 'img/OMG crew.jpg',
                alt: 'OMG Crew practice and crew spirit',
                caption: 'OMG Crew era: loud, hungry, and full of energy.',
            },
            {
                type: 'paragraph',
                text: 'Not long after, I joined a neighborhood crew called OMG Crew.',
            },
            {
                type: 'paragraph',
                text: 'And suddenly, my memories had a soundtrack.',
            },
            {
                type: 'paragraph',
                text: 'We practiced. We battled. We joined showcases, competitions, and small events. We were young, loud, hungry, and full of energy. I will never forget that period. If Chapter 01 was quiet Da Lat mornings, this chapter was schoolyard concrete, spinning sneakers, sore arms, and the feeling of trying again after falling for the hundredth time.',
            },
            {
                type: 'paragraph',
                text: 'That became one of the strongest memories of my younger years.',
            },
            {
                type: 'image',
                src: 'img/viethiphop8.jpg',
                alt: 'University Village practice floor',
                caption: 'Early evenings in University Village.',
            },
            {
                type: 'paragraph',
                text: 'Later, I carried that love with me into university.',
            },
            {
                type: 'paragraph',
                text: 'My university was far from the center of Ho Chi Minh City, in an area we called the University Village. It had around eight universities gathered together, which made the whole place feel like a strange little country of students. I had more free time than I expected, so I started practicing alone on the ground floor of a student residence in the early evenings.',
            },
            {
                type: 'paragraph',
                text: 'Day after day, I kept going back.',
            },
            {
                type: 'paragraph',
                text: 'Then one day, another guy showed up at the exact same place to practice.',
            },
            {
                type: 'paragraph',
                text: 'I walked over and said, "Hey, let\'s do this together."',
            },
            {
                type: 'paragraph',
                text: 'That guy was Ti, now Minh Ti, a stand-up comedian and the CEO of Monstio, a creative studio focused on great cartoon character design. Even back then, he was already one of the most talented people I knew.',
            },
            {
                type: 'image',
                src: 'img/viethiphop4.jpg',
                alt: 'Viet Le Duy and Minh Ti during practice days',
                caption: 'Me and Minh Ti in those early practice years.',
            },
            {
                type: 'paragraph',
                text: 'For some reason, more and more people started showing up. One person became two. Two became a small group. And from that strange little gathering, we founded Monkeez Crew, the first hip hop crew in the area.',
            },
            {
                type: 'paragraph',
                text: 'To be honest, we were not exactly great at hip hop back then.',
            },
            {
                type: 'paragraph',
                text: 'But we had energy. And sometimes, energy is enough to start something.',
            },
            {
                type: 'image',
                src: 'img/viethiphop10.jpg',
                alt: 'Crew growth and battles',
                caption: 'From small gatherings to a bigger movement.',
            },
            {
                type: 'paragraph',
                text: 'A few months later, we met Waking Crew, another crew from the same area. They were all b-boys, and of course, they looked far cooler than us. They had tricks, power moves, and that sharper battle energy. Monkeez had some very weird basic hip hop moves.',
            },
            {
                type: 'paragraph',
                text: 'But it was fun.',
            },
            {
                type: 'paragraph',
                text: 'We met. We battled. We practiced. Then instead of staying separate, we decided to join forces and become something bigger.',
            },
            {
                type: 'paragraph',
                text: 'That was how Universe Family began.',
            },
            {
                type: 'paragraph',
                text: 'We practiced together, shared what we knew, created choreographies, joined local competitions, and even won a few awards. At some point, we became known around the University Village. We were not one of the greatest dance clubs in Ho Chi Minh City, but in our little world, we were something.',
            },
            {
                type: 'paragraph',
                text: 'At our peak, around 50 people joined the club and practiced together.',
            },
            {
                type: 'paragraph',
                text: 'For a while, it felt like it could last forever.',
            },
            {
                type: 'paragraph',
                text: 'But time does what time always does. People grew up. We went to work. Some started families. Life moved forward. The crews and the club are still there in some form, and the groove never really disappeared. But those exact days, that exact feeling, that exact wild happiness of being young together, those things belong to their own time now.',
            },
            {
                type: 'paragraph',
                text: 'Looking back, it still makes me feel something.',
            },
            {
                type: 'paragraph',
                text: 'We were not perfect. We were not famous. We were not supposed to become anything big.',
            },
            {
                type: 'paragraph',
                text: 'But somehow, we built a small world from nothing.',
            },
            {
                type: 'paragraph',
                text: 'And maybe that was one of the first times I learned how powerful a dream can become when people gather around it.',
            },
        ],
    },
    3: {
        title: 'Started the Creative Journey',
        kicker: 'Chapter 03',
        lead: 'Eventually, I graduated from the University of Economics and Law, but the future still did not look clear to me.',
        bodyBlocks: [
            {
                type: 'paragraph',
                text: 'I studied at the University of Economics and Law, where I learned quite a lot about economics, business, and how the world is supposed to work on paper.',
            },
            {
                type: 'paragraph',
                text: 'But even with all that knowledge, the future still did not look clear to me.',
            },
            {
                type: 'paragraph',
                text: 'Knowing a little about economics did not suddenly give me a map. It did not tell me exactly what kind of work I should do, what kind of life I should build, or who I was supposed to become.',
            },
            {
                type: 'paragraph',
                text: 'But somewhere during those university years, I started to imagine something.',
            },
            {
                type: 'paragraph',
                text: 'I did not have the exact words for it yet, but I kept thinking about creating visual products for companies. Something with images. Something with design. Something that could help a business tell its story, explain what it does, and look better in the world.',
            },
            {
                type: 'image',
                src: 'img/earlycreative05.JPG',
                alt: 'Early creative work image',
                caption: 'An early creative moment before the path became clear.',
                objectPosition: 'center 38%',
            },
            {
                type: 'paragraph',
                text: 'It was still blurry. But the shape was there.',
            },
            {
                type: 'paragraph',
                text: 'During my internship period near the end of my fourth year, I was lucky that I already knew a bit about motion graphics. That small skill opened the first professional door for me.',
            },
            {
                type: 'paragraph',
                text: 'I was accepted into a company with a parent company in Switzerland (21ilab). And for someone just starting out, that environment was incredibly valuable. I had the chance to work around people who were much more experienced than me, people who knew how professional work should be done, how ideas should be presented, how standards should be kept, and how a real team could operate.',
            },
            {
                type: 'image',
                src: 'img/21ilab.jpg',
                alt: '21ilab team or workspace',
                caption: 'My first professional door: 21ilab.',
            },
            {
                type: 'paragraph',
                text: 'That period gave me something important: a first look at the working world from inside the room. Not from school. Not from theory. But from actual people doing actual work.',
            },
            {
                type: 'paragraph',
                text: 'Later, I decided to move to Red Cat Motion, one of the leading animation studios in Vietnam at the time.',
            },
            {
                type: 'paragraph',
                text: 'That was another important step.',
            },
            {
                type: 'paragraph',
                text: 'At Red Cat Motion, I entered a more specialized creative environment, surrounded by people with strong skills, serious standards, and real industry experience. The work was sharper. The expectations were higher. The world of animation and motion design became more real to me.',
            },
            {
                type: 'image',
                src: 'img/rcm01.jpg',
                alt: 'Red Cat Motion project or studio image 01',
                caption: 'Red Cat Motion, where the work became sharper.',
            },
            {
                type: 'paragraph',
                text: 'But beyond the work, there was something else that stayed with me.',
            },
            {
                type: 'paragraph',
                text: 'I met people there who did not remain only as colleagues. Many of them became friends, creative companions, and people I would continue to talk to, learn from, exchange ideas with, and support through the many strange turns of the career journey later on.',
            },
            {
                type: 'image',
                src: 'img/rcm03.jpg',
                alt: 'Red Cat Motion project or studio image 03',
                caption: 'The people I met there stayed important long after the job changed.',
            },
            {
                type: 'paragraph',
                text: 'After that, I continued to another company (DRAV), where a different door opened.',
            },
            {
                type: 'paragraph',
                text: 'With the guidance of my leader there, I had the chance to step much deeper into the world of stage visuals and live events. This was where my 3D skills grew a lot. I worked on many large-scale events, where images were no longer just sitting on a screen. They became part of a stage, part of the lights, part of the music, part of a whole live experience happening in front of thousands of people.',
            },
            {
                type: 'image',
                src: 'img/phoenix matxi kids.jpg',
                alt: 'Phoenix Matxi Kids stage visual or event image',
                caption: 'Stage visuals moving into real live moments.',
            },
            {
                type: 'paragraph',
                text: 'That period was special.',
            },
            {
                type: 'paragraph',
                text: 'It stood somewhere between professional production and artistic expression. Between technical execution and the feeling of building something massive for a real audience. There were moments when the work was just one small part of a much bigger stage, but even that small part carried its own electricity.',
            },
            {
                type: 'paragraph',
                text: 'Looking back, I think this chapter was not about becoming great yet.',
            },
            {
                type: 'paragraph',
                text: 'It was about entering the field. It was about standing close to people who were better than me. It was about learning what professional creative work actually looked like. It was about discovering how far images could travel, from a computer screen to animation, from animation to stages, from stages to real emotions in a crowd.',
            },
            {
                type: 'paragraph',
                text: 'I still did not know exactly where the path would lead.',
            },
            {
                type: 'paragraph',
                text: 'But every place I passed through gave me something. Every team shaped me a little. Every project left a mark.',
            },
            {
                type: 'paragraph',
                text: 'And slowly, those experiences became part of the person I am today.',
            },
        ],
    },
    4: {
        title: 'Mighty Stone',
        kicker: 'Chapter 04',
        lead: 'It was a beautiful day in 2018.',
        bodyBlocks: [
            {
                type: 'paragraph',
                text: 'After spending several years working at different companies, something unexpected happened. The last company I worked for, DRAV, had stopped operating. And just like that, I found myself having to figure things out on my own.',
            },
            {
                type: 'paragraph',
                text: 'I moved into a small apartment with a friend. There was not much to begin with. Just me, my computer, a handful of connections, and a few tiny projects that somehow brought in enough money to keep things moving.',
            },
            {
                type: 'image',
                src: 'img/mightystone01.JPG',
                alt: 'The first Mighty Stone workspace in a small apartment',
                caption: 'The small apartment where the first stones were laid.',
            },
            {
                type: 'paragraph',
                text: 'But I had something in mind.',
            },
            {
                type: 'paragraph',
                text: 'For years, I had been slowly shaping an idea of what I wanted to do. And now, partly because of the circumstances and partly because that blurry idea had finally started to make sense, I thought:',
            },
            {
                type: 'paragraph',
                parts: [{ text: 'If not now, then when?', emphasis: 'italic' }],
            },
            {
                type: 'paragraph',
                text: 'So, on April 1st, 2018, Mighty Stone began.',
            },
            {
                type: 'paragraph',
                text: 'Even the name took me quite a while to figure out.',
            },
            {
                type: 'paragraph',
                text: 'I imagined a collection of different stones, each with its own shape, color, character, and value. Some ordinary, some precious, but all belonging to the same collection.',
            },
            {
                type: 'paragraph',
                text: 'There was also a little idea behind it that I really liked.',
            },
            {
                type: 'paragraph',
                text: 'A single stone might not seem like much. But put enough stones together, and you could build a castle, a pyramid, or even the Great Wall of China.',
            },
            {
                type: 'paragraph',
                text: 'That was the spirit of Mighty Stone.',
            },
            {
                type: 'paragraph',
                text: 'And so, I started collecting stones.',
            },
            {
                type: 'paragraph',
                text: 'Not long after, I managed to convince a few friends and people I knew to join the journey. We started small, carrying whatever experience we had gathered from our previous jobs, learning as we worked, making mistakes, fixing them, and occasionally getting our hands on projects a little bigger than anything we had done before.',
            },
            {
                type: 'image',
                src: 'img/ms04.jpg',
                alt: 'Mighty Stone team photo in front of a wooden house',
                caption: 'Some of the early stones in the collection.',
            },
            {
                type: 'paragraph',
                text: 'We kept working, learning, and building. Slowly putting together a team, a portfolio, relationships with clients, and something that could eventually be called a studio.',
            },
            {
                type: 'paragraph',
                text: 'Looking back, those early days were quite something.',
            },
            {
                type: 'paragraph',
                text: 'We did not have much. No grand system, no impressive office, no perfectly planned future. Just a lot of passion and a strong belief that somehow, if we kept going, things would get better.',
            },
            {
                type: 'image',
                src: 'img/ms02.jpg',
                alt: 'Mighty Stone team holding lucky money envelopes',
                caption: 'Not much to begin with, except passion and each other.',
            },
            {
                type: 'paragraph',
                text: 'And perhaps that belief was the most valuable thing we had.',
            },
            {
                type: 'paragraph',
                text: 'Because the journey was certainly not all sunshine and rainbows.',
            },
            {
                type: 'paragraph',
                text: 'People came and went. Some projects turned out great, while others were simply good enough to get the job done. We made decisions that worked and plenty that did not. There were difficult moments, unexpected changes, and lessons that were not always pleasant to learn.',
            },
            {
                type: 'paragraph',
                text: 'But we kept going.',
            },
            {
                type: 'paragraph',
                text: 'And after nearly eight years, the difference between the Mighty Stone of those early days and the Mighty Stone of today is something I can clearly see.',
            },
            {
                type: 'image',
                src: 'img/ms01.jpg',
                alt: 'Mighty Stone team gathered around a fire pit outdoors',
                caption: 'Growing up together, one year at a time.',
            },
            {
                type: 'paragraph',
                text: 'We have grown up.',
            },
            {
                type: 'paragraph',
                text: 'What began as a small group of young creatives running mostly on passion has gradually become a more professional and stable creative studio. We have built better workflows, clearer standards, stronger capabilities, and a much better understanding of how we want to work.',
            },
            {
                type: 'paragraph',
                text: 'More importantly, we have started to see beyond simply completing projects.',
            },
            {
                type: 'paragraph',
                text: 'We now have a clearer vision of what we want to become, how we want to serve our clients, and how the things we create can bring real value to businesses, people, and everyday life.',
            },
            {
                type: 'image',
                src: 'img/ms05.jpg',
                alt: 'Mighty Stone team dressed up at an event',
                caption: 'The Mighty Stone of today.',
                objectPosition: 'center 30%',
            },
            {
                type: 'paragraph',
                text: 'Of course, we are still figuring things out.',
            },
            {
                type: 'paragraph',
                text: 'There are still plenty of things to improve, new challenges to overcome, and ideas we have not yet brought to life. Mighty Stone will keep changing, learning, and hopefully becoming a little better with every passing year.',
            },
            {
                type: 'paragraph',
                text: 'Sometimes, I think back to that small apartment in 2018.',
            },
            {
                type: 'paragraph',
                text: 'One guy. One computer. A few tiny projects. And an idea that was probably a little bigger than what he could handle at the time.',
            },
            {
                type: 'image',
                src: 'img/ms03.jpg',
                alt: 'Viet Le Duy looking up under a glass roof',
                caption: 'Still looking for the next stone.',
                objectPosition: 'center 35%',
            },
            {
                type: 'paragraph',
                text: 'It is quite something to see how far those first few stones have taken us.',
            },
            {
                type: 'paragraph',
                text: 'And the collection is still growing.',
            },
            {
                type: 'paragraph',
                parts: [{ text: 'There are many more stones to find, many more things to build, and hopefully, many more stories worth telling.', emphasis: 'bold' }],
            },
            {
                type: 'paragraph',
                parts: [
                    { text: 'Visit Mighty Stone at ' },
                    { text: 'mightystone.vn', href: 'https://mightystone.vn/' },
                    { text: '.' },
                ],
            },
        ],
        bodyBlocksVi: [
            {
                type: 'paragraph',
                text: 'Sau một số năm làm việc tại các công ty, chuyện gì đến rồi cũng đã đến. Công ty gần nhất mà mình làm việc, DRAV, đã tạm dừng hoạt động. Và thế là mình bắt đầu những ngày tháng phải tự lo cho bản thân.',
            },
            {
                type: 'paragraph',
                text: 'Mình chuyển đến một căn hộ chung cư nhỏ, sống cùng một người bạn. Cũng chính tại nơi này, những viên gạch đầu tiên của Mighty Stone đã được đặt xuống.',
            },
            {
                type: 'image',
                src: 'img/mightystone01.JPG',
                alt: 'Góc làm việc đầu tiên của Mighty Stone trong căn hộ nhỏ',
                caption: 'Căn hộ nhỏ nơi những viên đá đầu tiên được đặt xuống.',
            },
            {
                type: 'paragraph',
                text: 'Trong căn hộ nhỏ ấy, mình bắt đầu với một chiếc máy tính, một vài mối quan hệ ít ỏi và những dự án nhỏ giọt, chút xíu xiu, nhưng cũng đủ để giúp mình vượt qua những năm tháng đầu tiên.',
            },
            {
                type: 'paragraph',
                parts: [
                    { text: 'Mình đã nghĩ: ' },
                    { text: '"Nếu không phải lúc này, thì còn lúc nào khác?"', emphasis: 'italic' },
                ],
            },
            {
                type: 'paragraph',
                text: 'Thời điểm đó, một phần vì hoàn cảnh, nhưng một phần cũng vì những ý tưởng mà mình ấp ủ từ lâu đã dần hiện ra rõ ràng hơn. Mình cảm thấy đã đến lúc phải thực sự bắt tay vào làm.',
            },
            {
                type: 'paragraph',
                text: 'Và thế là, ngày 01 tháng 04 năm 2018, Mighty Stone ra đời.',
            },
            {
                type: 'paragraph',
                text: 'Ngay cả cái tên Mighty Stone cũng là thứ khiến mình mất khá nhiều thời gian để suy nghĩ.',
            },
            {
                type: 'paragraph',
                text: 'Ý tưởng ban đầu của mình là xây dựng một tập thể được tạo nên từ nhiều viên đá khác nhau. Đá thì có rất nhiều loại, với hình dáng, màu sắc, đặc tính và giá trị riêng biệt. Có những viên đá bình thường, cũng có những loại đá quý hiếm. Mình hình dung Mighty Stone giống như một bộ sưu tập những viên đá như thế.',
            },
            {
                type: 'paragraph',
                text: 'Ngoài ra, cái tên còn có một ẩn ý khá vui mà mình rất thích.',
            },
            {
                type: 'paragraph',
                text: 'Một viên đá riêng lẻ có thể nhỏ bé và chẳng làm được gì nhiều. Nhưng khi tập hợp đủ những viên đá lại với nhau, người ta có thể xây nên những lâu đài, kim tự tháp, hay thậm chí cả Vạn Lý Trường Thành.',
            },
            {
                type: 'paragraph',
                text: 'Đó cũng chính là tinh thần mà mình muốn gửi gắm vào Mighty Stone.',
            },
            {
                type: 'paragraph',
                text: 'Và cứ thế, Mighty Stone bắt đầu hành trình góp nhặt những viên đá đầu tiên.',
            },
            {
                type: 'paragraph',
                text: 'Không lâu sau đó, mình đã rủ rê được một vài người bạn, một số anh em quen biết để cùng nhau làm việc. Chúng mình bắt đầu với những kinh nghiệm ít ỏi tích lũy được từ các công ty cũ, vừa làm vừa học, vừa thử nghiệm, mắc sai lầm rồi lại rút kinh nghiệm. Thỉnh thoảng, chúng mình lại may mắn có được một vài dự án lớn hơn những gì từng thực hiện trước đó, và cứ thế từng bước trưởng thành.',
            },
            {
                type: 'image',
                src: 'img/ms04.jpg',
                alt: 'Ảnh tập thể Mighty Stone trước một ngôi nhà gỗ',
                caption: 'Những viên đá đầu tiên trong bộ sưu tập.',
            },
            {
                type: 'paragraph',
                text: 'Chúng mình không ngừng làm việc, học hỏi và xây dựng mọi thứ, từ đội ngũ, năng lực chuyên môn cho đến portfolio và những mối quan hệ với khách hàng.',
            },
            {
                type: 'paragraph',
                text: 'Nhớ lại những ngày đầu tiên, thật vui vì lúc ấy chúng mình chẳng có gì nhiều ngoài đam mê và một niềm tin mãnh liệt rằng rồi một ngày, mọi thứ sẽ tốt đẹp hơn.',
            },
            {
                type: 'image',
                src: 'img/ms02.jpg',
                alt: 'Tập thể Mighty Stone cầm bao lì xì',
                caption: 'Chẳng có gì nhiều, ngoài đam mê và những người đồng hành.',
            },
            {
                type: 'paragraph',
                text: 'Có lẽ cũng chính nhờ niềm tin ấy mà mình vẫn tiếp tục hành trình này cho đến tận hôm nay.',
            },
            {
                type: 'paragraph',
                text: 'Tất nhiên, con đường xây dựng Mighty Stone không phải lúc nào cũng trải đầy hoa hồng.',
            },
            {
                type: 'paragraph',
                text: 'Chúng mình cũng có những người đến rồi đi. Có những dự án được hoàn thành tốt đẹp, nhưng cũng có những sản phẩm chưa thật sự xuất sắc hay đáng nhớ. Có những quyết định đúng đắn, những sai lầm và cả những bài học mà phải đến rất lâu sau mình mới thực sự hiểu được giá trị của chúng.',
            },
            {
                type: 'paragraph',
                text: 'Thế nhưng, sau gần tám năm phát triển, khi nhìn lại Mighty Stone của những ngày đầu và Mighty Stone của hôm nay, mình có thể thấy một khoảng cách rất lớn.',
            },
            {
                type: 'image',
                src: 'img/ms01.jpg',
                alt: 'Tập thể Mighty Stone quây quần bên bếp lửa ngoài trời',
                caption: 'Cùng nhau trưởng thành qua từng năm.',
            },
            {
                type: 'paragraph',
                text: 'Chúng mình đã thực sự trưởng thành.',
            },
            {
                type: 'paragraph',
                text: 'Mighty Stone ngày hôm nay không còn là một nhóm sáng tạo non trẻ chỉ làm việc bằng ngọn lửa đam mê bừng cháy, đôi khi cũng khá bập bùng và thiếu ổn định.',
            },
            {
                type: 'paragraph',
                text: 'Thay vào đó là một Creative Studio chuyên nghiệp và vững vàng hơn, với những quy trình làm việc, định hướng phát triển và tiêu chuẩn chất lượng ngày càng rõ ràng.',
            },
            {
                type: 'paragraph',
                text: 'Quan trọng hơn, chúng mình đã dần định hình được tầm nhìn về tương lai, về cách phục vụ khách hàng, cũng như cách tạo ra những sản phẩm sáng tạo không chỉ đẹp hay ấn tượng, mà còn mang lại giá trị thực tế cho doanh nghiệp, con người và cuộc sống.',
            },
            {
                type: 'image',
                src: 'img/ms05.jpg',
                alt: 'Tập thể Mighty Stone tại một sự kiện',
                caption: 'Mighty Stone của hôm nay.',
                objectPosition: 'center 30%',
            },
            {
                type: 'paragraph',
                text: 'Dĩ nhiên, vẫn còn rất nhiều điều phải học hỏi và hoàn thiện.',
            },
            {
                type: 'paragraph',
                text: 'Hành trình của Mighty Stone sẽ tiếp tục với những thay đổi, những thử nghiệm và cả những lần nâng cấp chính mình. Chúng mình sẽ tiếp tục xây dựng một tập thể ngày càng vững mạnh, phát triển bền vững và không ngừng mở rộng những điều mà mình có thể làm được.',
            },
            {
                type: 'paragraph',
                text: 'Đôi khi, nhìn lại căn hộ nhỏ ở Bình Thạnh năm ấy, mình vẫn thấy thật thú vị.',
            },
            {
                type: 'paragraph',
                text: 'Một chiếc máy tính. Một vài dự án nhỏ. Một ít mối quan hệ. Và một ý tưởng có lẽ còn lớn hơn rất nhiều so với khả năng của mình ở thời điểm đó.',
            },
            {
                type: 'image',
                src: 'img/ms03.jpg',
                alt: 'Viet Le Duy nhìn lên dưới mái kính',
                caption: 'Vẫn đang đi tìm viên đá tiếp theo.',
                objectPosition: 'center 35%',
            },
            {
                type: 'paragraph',
                text: 'Vậy mà những viên đá đầu tiên ấy đã đưa chúng mình đi được một chặng đường khá xa.',
            },
            {
                type: 'paragraph',
                text: 'Và bộ sưu tập ấy vẫn đang tiếp tục lớn lên.',
            },
            {
                type: 'paragraph',
                parts: [{ text: 'Vẫn còn rất nhiều viên đá để tìm kiếm, nhiều điều thú vị để xây dựng, và hy vọng sẽ còn thật nhiều câu chuyện hay để kể cho mọi người nghe.', emphasis: 'bold' }],
            },
            {
                type: 'paragraph',
                parts: [
                    { text: 'Ghé thăm Mighty Stone tại ' },
                    { text: 'mightystone.vn', href: 'https://mightystone.vn/' },
                    { text: '.' },
                ],
            },
        ],
    },
    5: {
        title: 'Viet Le Duy - Creative Director',
        kicker: 'Chapter 05',
        lead: 'This chapter is about becoming a Creative Director, working with technology, and building projects that help clients move forward.',
        body: 'As Mighty Stone grew, so did the scope of the work. I stepped further into the role of Creative Director while also living inside a world of technology, systems, and execution. That mix led to meaningful client projects and creative experiments, including work like ONIWIRE, where the goal was always to build something useful, beautiful, and real.',
    },
    6: {
        title: '...',
        kicker: 'Chapter 06',
        lead: 'This chapter is still locked.',
        body: 'You have not reached this stage yet. The chapter will open later as the story moves forward.',
        locked: true,
    },
    7: {
        title: '...',
        kicker: 'Chapter 07',
        lead: 'This chapter is still locked.',
        body: 'You have not reached this stage yet. The chapter will open later as the story moves forward.',
        locked: true,
    },
    8: {
        title: '...',
        kicker: 'Chapter 08',
        lead: 'This chapter is still locked.',
        body: 'You have not reached this stage yet. The chapter will open later as the story moves forward.',
        locked: true,
    },
    9: {
        title: '...',
        kicker: 'Chapter 09',
        lead: 'This chapter is still locked.',
        body: 'You have not reached this stage yet. The chapter will open later as the story moves forward.',
        locked: true,
    },
    10: {
        title: 'Thank you!',
        kicker: 'Chapter 10',
        lead: 'This chapter is still locked.',
        body: 'You have not reached this stage yet. The chapter will open later as the story moves forward.',
        locked: true,
    },
};

let activeChapterId = '1';
let renderedChapterState = { id: '1', locked: false };
let chapterScrollAnimationFrame = null;
let moveUpScrollAnimationFrame = null;

// Open menu
menuButton.addEventListener('click', () => {
    fullscreenMenu.classList.add('active');
    document.body.style.overflow = 'hidden';
});

// Close menu
closeMenu.addEventListener('click', () => {
    fullscreenMenu.classList.remove('active');
    document.body.style.overflow = 'auto';
});

// Close menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const pageName = link.dataset.page;
        navigateTo(pageName);
        fullscreenMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
});

// Navigation functionality
async function loadBlogPostIfNeeded(pageName, targetPage) {
    if (!targetPage || !pageName.startsWith('blog-post-') || targetPage.dataset.loaded === 'true') {
        return;
    }

    try {
        const response = await fetch(`blog-posts/${pageName}.html`);
        if (!response.ok) {
            throw new Error(`Unable to load ${pageName}`);
        }

        targetPage.innerHTML = await response.text();
        targetPage.dataset.loaded = 'true';
        translateSite(targetPage);
    } catch (error) {
        targetPage.innerHTML = `
            <div class="blog-post">
                <a href="#" class="back-link" onclick="navigateTo('blog'); return false;">← Back to Blog</a>
                <div class="blog-post-header">
                    <h1>Post unavailable</h1>
                </div>
                <div class="blog-post-content">
                    <p>Sorry, this blog post could not be loaded right now.</p>
                </div>
            </div>
        `;
        targetPage.dataset.loaded = 'error';
        console.error(error);
    }
}

async function navigateTo(pageName) {
    if (pageName !== 'gallery' && artSelectedVideo) {
        artSelectedVideo.pause();
        if (artModal && !artModal.hidden) {
            closeArtModal();
        }
    }

    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show selected page
    const targetPage = document.getElementById(pageName);
    if (targetPage) {
        await loadBlogPostIfNeeded(pageName, targetPage);
        translateSite(targetPage);
        targetPage.classList.add('active');
    }

    window.dispatchEvent(new CustomEvent('pageview', {
        detail: { pageName }
    }));
    
    // Scroll to top
    window.scrollTo(0, 0);
    updateMoveUpButtonVisibility();
}

// Close menu when pressing Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && fullscreenMenu.classList.contains('active')) {
        fullscreenMenu.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

function getSelectedBlogLanguages() {
    return Array.from(blogTagButtons)
        .filter(button => button.classList.contains('active'))
        .map(button => button.dataset.tag);
}

function applyBlogFilters() {
    if (!blogCards.length) {
        return;
    }

    const query = (blogSearchInput?.value || '').trim().toLowerCase();
    const selectedLanguages = getSelectedBlogLanguages();
    const activeLanguages = selectedLanguages.length
        ? selectedLanguages
        : ['english', 'vietnamese'];

    let visibleCount = 0;

    blogCards.forEach(card => {
        if (card.hidden) {
            return;
        }
        const language = card.dataset.language || '';
        const searchableText = card.textContent.toLowerCase();
        const matchesQuery = !query || searchableText.includes(query);
        const matchesLanguage = activeLanguages.includes(language);
        const isVisible = matchesQuery && matchesLanguage;

        card.style.display = isVisible ? '' : 'none';

        if (isVisible) {
            visibleCount += 1;
        }
    });

    if (blogNoResults) {
        blogNoResults.hidden = visibleCount > 0;
    }
}

if (blogSearchInput) {
    blogSearchInput.addEventListener('input', applyBlogFilters);
}

blogTagButtons.forEach(button => {
    button.addEventListener('click', () => {
        button.classList.toggle('active');
        applyBlogFilters();
    });
});

applyBlogFilters();

function applyTheme(themeName) {
    const resolvedTheme = themeName === 'dark' ? 'dark' : 'light';
    document.body.dataset.theme = resolvedTheme;
    localStorage.setItem('vld-theme', resolvedTheme);

    if (themeToggle) {
        themeToggle.dataset.mode = resolvedTheme;
        const themeLabel = resolvedTheme === 'dark' ? 'Switch to bright mode' : 'Switch to dark mode';
        themeToggle.setAttribute('aria-label', themeLabel);
        if (currentLanguage === 'vi') {
            translateSite(themeToggle);
        }
    }
}

function getChapter(chapterId) {
    return chapterData[Number(chapterId)] || chapterData[1];
}

function syncChapterButtons(chapterId) {
    chapterButtons.forEach(button => {
        button.classList.toggle('active', button.dataset.chapter === String(chapterId));
    });
}

function createRichTextNode(part) {
    let node = document.createTextNode(part.text);

    if (part.emphasis === 'italic' || part.emphasis === 'bold') {
        const wrapper = document.createElement(part.emphasis === 'italic' ? 'em' : 'strong');
        wrapper.appendChild(node);
        node = wrapper;
    }

    if (part.href) {
        const link = document.createElement('a');
        link.href = part.href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        link.appendChild(node);
        node = link;
    }

    return node;
}

function renderChapterBody(chapter) {
    if (!chapterStoryBody) {
        return;
    }

    const localizedBlocks = currentLanguage === 'vi' && Array.isArray(chapter.bodyBlocksVi) && chapter.bodyBlocksVi.length
        ? chapter.bodyBlocksVi
        : chapter.bodyBlocks;

    if (Array.isArray(localizedBlocks) && localizedBlocks.length) {
        const nodes = localizedBlocks
            .map(block => {
                if (!block || typeof block !== 'object') {
                    return null;
                }

                if (block.type === 'image' && block.src) {
                    const figure = document.createElement('figure');
                    figure.className = 'chapter-story-media';

                    const image = document.createElement('img');
                    image.src = block.src;
                    image.alt = block.alt || '';
                    image.loading = 'lazy';
                    image.decoding = 'async';
                    if (block.objectPosition) {
                        image.style.objectPosition = block.objectPosition;
                    }
                    figure.appendChild(image);

                    if (block.caption) {
                        const caption = document.createElement('figcaption');
                        caption.textContent = block.caption;
                        figure.appendChild(caption);
                    }

                    return figure;
                }

                if (block.type === 'paragraph' && Array.isArray(block.parts) && block.parts.length) {
                    const paragraphNode = document.createElement('p');
                    block.parts.forEach(part => {
                        if (part && part.text) {
                            paragraphNode.appendChild(createRichTextNode(part));
                        }
                    });
                    return paragraphNode;
                }

                if (block.type === 'paragraph' && block.text) {
                    const paragraphNode = document.createElement('p');
                    paragraphNode.textContent = block.text;
                    return paragraphNode;
                }

                return null;
            })
            .filter(Boolean);

        chapterStoryBody.replaceChildren(...nodes);
        return;
    }

    const paragraphList = Array.isArray(chapter.bodyParagraphs) && chapter.bodyParagraphs.length
        ? chapter.bodyParagraphs
        : [chapter.body];

    const paragraphElements = paragraphList
        .filter(Boolean)
        .map(paragraph => {
            const paragraphNode = document.createElement('p');
            paragraphNode.textContent = paragraph;
            return paragraphNode;
        });

    chapterStoryBody.replaceChildren(...paragraphElements);
}

function renderChapter(chapterId, options = {}) {
    const chapter = getChapter(chapterId);
    const isLocked = Boolean(chapter.locked || options.locked);
    renderedChapterState = { id: String(chapterId), locked: isLocked };

    if (chapterStoryKicker) {
        chapterStoryKicker.textContent = chapter.kicker;
    }

    if (chapterStoryTitle) {
        chapterStoryTitle.textContent = chapter.title;
    }

    if (chapterStoryLead) {
        chapterStoryLead.textContent = chapter.lead;
    }

    renderChapterBody(chapter);

    if (chapterStoryLock) {
        chapterStoryLock.hidden = !isLocked;
    }

    if (!isLocked && options.persist) {
        activeChapterId = String(chapterId);
        syncChapterButtons(activeChapterId);
    }

    translateSite(chapterStoryPanel);
}

function moveChapter(direction) {
    const currentId = Number(activeChapterId);
    const nextId = Math.min(10, Math.max(1, currentId + direction));
    const nextChapter = getChapter(nextId);

    if (nextChapter.locked) {
        renderChapter(nextId, { locked: true });
        return;
    }

    renderChapter(nextId, { persist: true });
}

function startAcceleratedStoryPanelScroll() {
    if (!chapterStoryPanel) {
        return;
    }

    if (chapterScrollAnimationFrame) {
        cancelAnimationFrame(chapterScrollAnimationFrame);
        chapterScrollAnimationFrame = null;
    }

    const startY = window.scrollY;
    const targetY = chapterStoryPanel.getBoundingClientRect().top + window.scrollY - 18;
    const distance = targetY - startY;

    if (Math.abs(distance) < 4) {
        return;
    }

    const duration = 760;
    const startTime = performance.now();

    const easeInCubic = t => t * t * t;

    const step = now => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeInCubic(progress);

        window.scrollTo({
            top: startY + distance * eased,
            behavior: 'auto',
        });

        if (progress < 1) {
            chapterScrollAnimationFrame = requestAnimationFrame(step);
        } else {
            chapterScrollAnimationFrame = null;
        }
    };

    chapterScrollAnimationFrame = requestAnimationFrame(step);
}

function scrollToChapterSelect() {
    const targetY = chapterSelectSection
        ? Math.max(0, chapterSelectSection.getBoundingClientRect().top + window.scrollY - 18)
        : 0;

    if (moveUpScrollAnimationFrame) {
        cancelAnimationFrame(moveUpScrollAnimationFrame);
        moveUpScrollAnimationFrame = null;
    }

    const startY = window.scrollY;
    const distance = targetY - startY;

    if (Math.abs(distance) < 2) {
        window.scrollTo({ top: targetY, behavior: 'auto' });
        return;
    }

    const duration = 1120;
    const startTime = performance.now();
    const easeInOutCubic = t => (
        t < 0.5
            ? 4 * t * t * t
            : 1 - Math.pow(-2 * t + 2, 3) / 2
    );

    const step = now => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = easeInOutCubic(progress);

        window.scrollTo({
            top: startY + distance * eased,
            behavior: 'auto',
        });

        if (progress < 1) {
            moveUpScrollAnimationFrame = requestAnimationFrame(step);
        } else {
            moveUpScrollAnimationFrame = null;
        }
    };

    moveUpScrollAnimationFrame = requestAnimationFrame(step);
}

function updateMoveUpButtonVisibility() {
    if (!moveUpButton) {
        return;
    }

    const activePage = document.querySelector('.page.active');
    const isHomePage = activePage?.id === 'home';
    const defaultBottomOffset = window.innerWidth <= 480 ? 20 : 28;
    const defaultRightOffset = window.innerWidth <= 480 ? 20 : 40;
    let shouldShow = isHomePage && window.scrollY > 360;
    let targetRightOffset = moveUpButton.style.right || `${defaultRightOffset}px`;

    moveUpButton.style.bottom = `${defaultBottomOffset}px`;

    if (shouldShow && chapterStoryPanel) {
        const panelRect = chapterStoryPanel.getBoundingClientRect();
        const buttonHeight = moveUpButton.offsetHeight || 54;
        const minVisibleBottom = buttonHeight + defaultBottomOffset;
        const panelInsetRight = Math.max(defaultRightOffset, window.innerWidth - panelRect.right + defaultRightOffset);
        targetRightOffset = `${panelInsetRight}px`;

        if (panelRect.bottom <= minVisibleBottom) {
            shouldShow = false;
        } else {
            const overlap = Math.max(0, window.innerHeight - panelRect.bottom + defaultBottomOffset);
            moveUpButton.style.bottom = `${defaultBottomOffset + overlap}px`;
        }
    }

    if (shouldShow) {
        moveUpButton.style.right = targetRightOffset;
    }

    moveUpButton.classList.toggle('is-visible', shouldShow);
}

function renderArtPiece(artId) {
    const piece = artPieces[artId];

    if (!piece) {
        return;
    }

    if (currentArtId !== artId) {
        if (artModal && !artModal.hidden) {
            closeArtModal();
        }
        if (artSelectedVideo) {
            artSelectedVideo.pause();
        }
    }
    currentArtId = artId;

    artVinylButtons.forEach(button => {
        const isSelected = button.dataset.artId === artId;
        button.classList.toggle('active', isSelected);
        button.classList.toggle('is-selected', isSelected);
        button.setAttribute('aria-pressed', String(isSelected));
    });

    if (artSelectedTitle) {
        artSelectedTitle.textContent = piece.title;
    }

    if (artSelectedMeta) {
        artSelectedMeta.textContent = piece.meta;
    }

    if (artSelectedDescription) {
        const paragraphs = Array.isArray(piece.description) ? piece.description : [piece.description];
        artSelectedDescription.replaceChildren(...paragraphs.map(text => {
            const paragraph = document.createElement('p');
            paragraph.textContent = text;
            return paragraph;
        }));
    }

    if (artSelectedTags) {
        artSelectedTags.innerHTML = piece.tags.map(tag => `<span>${tag}</span>`).join('');
    }

    if (artSelectedImage) {
        if (piece.image && !piece.video) {
            artSelectedImage.src = piece.image;
            artSelectedImage.alt = piece.alt || piece.title;
            artSelectedImage.hidden = false;
        } else {
            artSelectedImage.hidden = true;
        }
    }

    if (artSelectedVideo) {
        artSelectedVideo.hidden = !piece.video;
        if (artVideoError) {
            artVideoError.hidden = !piece.video || !artSelectedVideo.error;
        }
        if (piece.video && artSelectedVideo.getAttribute('src') !== piece.video) {
            artSelectedVideo.src = piece.video;
            artSelectedVideo.poster = piece.coverImage;
        }
    }
    if (artTurntableVisual) {
        artTurntableVisual.classList.toggle('has-video', Boolean(piece.video));
    }

    translateSite(document.getElementById('gallery'));

}

function openArtModal() {
    if (!artModal || !artModalImage) {
        return;
    }

    const piece = artPieces[currentArtId];
    if (!piece || (!piece.image && !piece.video)) {
        return;
    }

    if (piece.video) {
        if (!artSelectedVideo || !artModalCaption || !artVideoError) {
            return;
        }
        artSelectedVideo.pause();
        artModalImage.hidden = true;
        artModalCaption.before(artSelectedVideo, artVideoError);
    } else {
        artModalImage.hidden = false;
        artModalImage.src = piece.image;
        artModalImage.alt = piece.alt || piece.title;
    }

    if (artModalCaption) {
        const title = currentLanguage === 'vi' ? (siteTranslations[piece.title] || piece.title) : piece.title;
        const type = currentLanguage === 'vi' ? (siteTranslations[piece.type] || piece.type) : piece.type;
        artModalCaption.textContent = `${title} · ${type}`;
    }

    artModal.hidden = false;
    document.body.style.overflow = 'hidden';
}

function closeArtModal() {
    if (!artModal) {
        return;
    }

    if (artSelectedVideo && artTurntableVisual && artModal.contains(artSelectedVideo)) {
        artSelectedVideo.pause();
        artTurntableVisual.insertBefore(artSelectedVideo, artFullviewButton);
        if (artVideoError) {
            artTurntableVisual.insertBefore(artVideoError, artFullviewButton);
        }
    }
    artModal.hidden = true;
    document.body.style.overflow = '';
}

const chapterButtons = Array.from(document.querySelectorAll('.chapter-strip'));

chapterButtons.forEach(button => {
    const chapterId = button.dataset.chapter;

    button.addEventListener('mouseenter', () => {
        if (button.dataset.locked === 'true') {
            renderChapter(chapterId, { locked: true });
            return;
        }

        renderChapter(chapterId);
    });

    button.addEventListener('focus', () => {
        if (button.dataset.locked === 'true') {
            renderChapter(chapterId, { locked: true });
            return;
        }

        renderChapter(chapterId);
    });

    button.addEventListener('click', () => {
        if (button.dataset.locked === 'true') {
            renderChapter(chapterId, { locked: true });
            startAcceleratedStoryPanelScroll();
            return;
        }

        renderChapter(chapterId, { persist: true });
        startAcceleratedStoryPanelScroll();
    });
});

if (chapterRack) {
    chapterRack.addEventListener('mouseleave', () => {
        renderChapter(activeChapterId, { persist: true });
    });
}

if (prevChapterButton) {
    prevChapterButton.addEventListener('click', () => {
        moveChapter(-1);
    });
}

if (nextChapterButton) {
    nextChapterButton.addEventListener('click', () => {
        moveChapter(1);
    });
}

if (moveUpButton) {
    moveUpButton.addEventListener('click', () => {
        scrollToChapterSelect();
    });
}

if (artVinylStack) {
    let scrollFrame = null;
    let scrollSpeed = 0;
    let lastFrameTime = null;
    let scrollRemainder = 0;

    function stopEdgeScroll() {
        if (scrollFrame !== null) {
            cancelAnimationFrame(scrollFrame);
            scrollFrame = null;
        }
        lastFrameTime = null;
        scrollRemainder = 0;
    }

    function scrollArtStack(time) {
        if (!artVinylStack.offsetHeight || document.activeElement?.matches('.art-vinyl-piece:focus-visible')) {
            stopEdgeScroll();
            return;
        }

        if (lastFrameTime !== null) {
            const elapsed = Math.min((time - lastFrameTime) / 1000, 0.05);
            scrollRemainder += scrollSpeed * elapsed;
            const distance = Math.trunc(scrollRemainder);
            scrollRemainder -= distance;
            artVinylStack.scrollTop += distance;
        }
        lastFrameTime = time;

        const maxScroll = artVinylStack.scrollHeight - artVinylStack.clientHeight;
        if ((scrollSpeed < 0 && artVinylStack.scrollTop <= 0) ||
            (scrollSpeed > 0 && artVinylStack.scrollTop >= maxScroll)) {
            stopEdgeScroll();
            return;
        }
        scrollFrame = requestAnimationFrame(scrollArtStack);
    }

    artVinylStack.addEventListener('pointermove', event => {
        if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            stopEdgeScroll();
            return;
        }

        const rect = artVinylStack.getBoundingClientRect();
        const edge = Math.min(88, rect.height * 0.2);
        const topDistance = event.clientY - rect.top;
        const bottomDistance = rect.bottom - event.clientY;
        if (topDistance < edge) {
            scrollSpeed = -140 - 160 * (1 - Math.max(0, topDistance) / edge);
        } else if (bottomDistance < edge) {
            scrollSpeed = 140 + 160 * (1 - Math.max(0, bottomDistance) / edge);
        } else {
            stopEdgeScroll();
            return;
        }

        if (scrollFrame === null) {
            scrollFrame = requestAnimationFrame(scrollArtStack);
        }
    });

    artVinylStack.addEventListener('pointerleave', stopEdgeScroll);
    artVinylStack.addEventListener('pointercancel', stopEdgeScroll);
    artVinylStack.addEventListener('wheel', stopEdgeScroll, { passive: true });
}

artVinylButtons.forEach(button => {
    button.addEventListener('mouseenter', () => {
        if (document.activeElement?.matches('.art-vinyl-piece:focus-visible')) {
            return;
        }
        renderArtPiece(button.dataset.artId);
    });

    button.addEventListener('click', () => {
        renderArtPiece(button.dataset.artId);
    });

    button.addEventListener('focus', () => {
        renderArtPiece(button.dataset.artId);
    });
});

if (artFullviewButton) {
    artFullviewButton.addEventListener('click', openArtModal);
}

if (artSelectedVideo && artVideoError) {
    artSelectedVideo.addEventListener('loadstart', () => {
        artVideoError.hidden = true;
    });
    artSelectedVideo.addEventListener('error', () => {
        artVideoError.hidden = false;
    });
}

if (artModalClose) {
    artModalClose.addEventListener('click', closeArtModal);
}

if (artModal) {
    artModal.addEventListener('click', event => {
        if (event.target === artModal) {
            closeArtModal();
        }
    });
}

window.addEventListener('keydown', event => {
    if (event.key === 'Escape' && artModal && !artModal.hidden) {
        closeArtModal();
    }
});

if (artVinylButtons.length) {
    renderArtPiece(artVinylButtons[0].dataset.artId);
}

if (window.scrollX !== 0) {
    window.scrollTo({ left: 0, top: window.scrollY, behavior: 'auto' });
}

window.addEventListener('scroll', () => {
    updateMoveUpButtonVisibility();
}, { passive: true });

if (themeToggle) {
    const storedTheme = localStorage.getItem('vld-theme');
    const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(storedTheme || (prefersDark ? 'dark' : 'light'));

    themeToggle.addEventListener('click', () => {
        applyTheme(document.body.dataset.theme === 'dark' ? 'light' : 'dark');
    });
} else {
    document.body.dataset.theme = localStorage.getItem('vld-theme') || 'light';
}

if (languageToggle) {
    languageToggle.addEventListener('click', () => {
        currentLanguage = currentLanguage === 'en' ? 'vi' : 'en';
        localStorage.setItem('vld-language', currentLanguage);
        // Chapters with a separate Vietnamese body need a fresh render, not just text-node translation.
        renderChapter(renderedChapterState.id, { locked: renderedChapterState.locked });
        translateSite();
    });
}

renderChapter(activeChapterId, { persist: true });
translateSite();
updateMoveUpButtonVisibility();