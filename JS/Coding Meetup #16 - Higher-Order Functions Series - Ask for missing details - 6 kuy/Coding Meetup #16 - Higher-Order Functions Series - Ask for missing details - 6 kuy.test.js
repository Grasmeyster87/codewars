const { assert, config } = require('chai');
config.truncateThreshold = 0;
const askForMissingDetails = require('./Coding Meetup #16 - Higher-Order Functions Series - Ask for missing details - 6 kuy');

describe('Tests', () => {
    it('test', () => {
        var list1 = [
            {
                firstName: null,
                lastName: 'I.',
                country: 'Argentina',
                continent: 'Americas',
                age: 35,
                language: 'Java',
            },
            {
                firstName: 'Lukas',
                lastName: 'X.',
                country: 'Croatia',
                continent: 'Europe',
                age: 35,
                language: null,
            },
            {
                firstName: 'Madison',
                lastName: 'U.',
                country: 'United States',
                continent: 'Americas',
                age: 32,
                language: 'Ruby',
            },
        ];

        var answer1 = [
            {
                firstName: null,
                lastName: 'I.',
                country: 'Argentina',
                continent: 'Americas',
                age: 35,
                language: 'Java',
                question: 'Hi, could you please provide your firstName.',
            },
            {
                firstName: 'Lukas',
                lastName: 'X.',
                country: 'Croatia',
                continent: 'Europe',
                age: 35,
                language: null,
                question: 'Hi, could you please provide your language.',
            },
        ];

        assert.deepEqual(askForMissingDetails(list1), answer1);

        var list2 = [
            {
                firstName: 'Sofia',
                lastName: 'I.',
                country: 'Argentina',
                continent: 'Americas',
                age: 35,
                language: 'Java',
            },
            {
                firstName: 'Lukas',
                lastName: 'X.',
                country: 'Croatia',
                continent: 'Europe',
                age: 35,
                language: 'Python',
            },
            {
                firstName: 'Madison',
                lastName: 'U.',
                country: 'United States',
                continent: 'Americas',
                age: 32,
                language: 'Ruby',
            },
        ];

        var answer2 = [];

        assert.deepEqual(askForMissingDetails(list2), answer2);
    });
});
