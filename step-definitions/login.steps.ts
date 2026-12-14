
import { Given, When, Then } from '@wdio/cucumber-framework';
import LoginKeywords from '../keywords/LoginKeywords.js';
import { users } from '../test-data/users.js';
import { expect } from 'expect-webdriverio'; 5
import { $ } from '@wdio/globals';

let currentUser: typeof users[number];

Given('I open the SauceDemo application', async () => {
    // Le navigateur sera ouvert au moment du login
});

When(
    'I login as {string} with password {string}',
    async (username: string, password: string) => {
        const user = users.find(u => u.username === username);

        if (!user) {
            throw new Error(`Unknown user: ${username}`);
        }

        await LoginKeywords.loginAs(user.username, password);
    }
);

When('I login as {string}', async (username: string) => {
    const user = users.find(u => u.username === username);

    if (!user) {
        throw new Error(`Unknown user: ${username}`);
    }

    currentUser = user;
    await LoginKeywords.loginAs(user.username, user.password);
});

Then('the login result should be correct', async () => {
    if (currentUser.expectedResult === 'success') {
        await LoginKeywords.verifySuccessfulLogin();
    } else {
        await expect($('[data-test="error"]')
        ).toBeDisplayed();
    }
});
Then('the login result should be {string}', async (expectedResult: string) => {
    if (expectedResult === 'success') {
        await LoginKeywords.verifySuccessfulLogin();
    } else {
        await expect($('[data-test="error"]')).toBeDisplayed();
    }
});
