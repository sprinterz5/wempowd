export const COLLECTIONS = [
    // Personalities
    {
        id: 'maya_angelou',
        type: 'personality',
        title: 'Maya Angelou',
        subtitle: 'Poet, Memoirist, and Civil Rights Activist',
        description: 'An American poet and civil rights activist. She published seven autobiographies, three books of essays, several books of poetry, and is credited with a list of plays, movies, and television shows spanning over 50 years.',
        quote: '"I have learned that people will forget what you said, people will forget what you did, but people will never forget how you made them feel."',
        image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4f/Maya_Angelou_at_the_Clinton_Library.jpg/440px-Maya_Angelou_at_the_Clinton_Library.jpg', // Placeholder or real URL if permitted, I'll use placeholders for now or generated ones later. 
        // Actually, I should use a generic placeholder or my own generated assets if I can. For now, I'll leave a note or use a solid color fallback.
        color: '#FFD700'
    },
    {
        id: 'marie_curie',
        type: 'personality',
        title: 'Marie Curie',
        subtitle: 'Physicist and Chemist',
        description: 'A Polish and naturalized-French physicist and chemist who conducted pioneering research on radioactivity. She was the first woman to win a Nobel Prize, the first person and the only woman to win the Nobel Prize twice.',
        quote: '"Nothing in life is to be feared, it is only to be understood. Now is the time to understand more, so that we may fear less."',
        color: '#4A148C'
    },
    {
        id: 'malala_yousafzai',
        type: 'personality',
        title: 'Malala Yousafzai',
        subtitle: 'Activist for Female Education',
        description: 'A Pakistani activist for female education and the 2014 Nobel Peace Prize laureate. She is known for human rights advocacy, especially the education of women and children in her native Swat Valley in Khyber Pakhtunkhwa, northwest Pakistan.',
        quote: '"We realize the importance of our voices only when we are silenced."',
        color: '#E91E63'
    },
    {
        id: 'ada_lovelace',
        type: 'personality',
        title: 'Ada Lovelace',
        subtitle: 'Mathematician and Writer',
        description: 'An English mathematician and writer, chiefly known for her work on Charles Babbage\'s proposed mechanical general-purpose computer, the Analytical Engine. She is often regarded as the first computer programmer.',
        quote: '"That brain of mine is something more than merely mortal; as time will show."',
        color: '#00BCD4'
    },

    // Organizations
    {
        id: 'global_fund_women',
        type: 'organization',
        title: 'Global Fund for Women',
        subtitle: 'Championing Gender Equality',
        description: 'A non-profit foundation that funds human rights initiatives. They envision a world where every woman and girl is strong, safe, powerful, and heard.',
        action: 'Support their cause',
        color: '#8BC34A'
    },
    {
        id: 'un_women',
        type: 'organization',
        title: 'UN Women',
        subtitle: 'United Nations Entity',
        description: 'The United Nations entity dedicated to gender equality and the empowerment of women. A global champion for women and girls.',
        action: 'Learn about HeForShe',
        color: '#2196F3'
    },

    // Stories
    {
        id: 'story_rosa',
        type: 'story',
        title: 'The Seat of Courage',
        subtitle: 'Rosa Parks',
        description: 'On December 1, 1955, in Montgomery, Alabama, Rosa Parks refused to obey the bus driver\'s order to give up her seat in the "colored section" to a white passenger, after the white section was filled. Her defiance sparked the Montgomery Bus Boycott.',
        color: '#FF5722'
    },
    {
        id: 'story_katherine',
        type: 'story',
        title: 'Hidden Figures',
        subtitle: 'Katherine Johnson',
        description: 'Katherine Johnson calculated the trajectories for many of NASA\'s missions. Her calculations were critical to the success of the first U.S. manned spaceflights. She broke barriers of race and gender to reach for the stars.',
        color: '#673AB7'
    },
    {
        id: 'story_wangari',
        type: 'story',
        title: 'Trees of Peace',
        subtitle: 'Wangari Maathai',
        description: 'Wangari Maathai founded the Green Belt Movement in Kenya, an environmental non-governmental organization focused on the planting of trees, environmental conservation, and women\'s rights. She became the first African woman to receive the Nobel Peace Prize.',
        color: '#4CAF50'
    }
];
