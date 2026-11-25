import { test as base, expect } from '@playwright/test';
import { LoginPage } from './LoginPage';
import { UsersPage } from './UsersPage';
import { StatusesPage } from './StatusesPage';
import { LabelsPage } from './LabelsPage';
import { TasksPage } from './TasksPage';

export const test = base.extend({
    // Фикстура для уже авторизованной страницы
    authedPage: async ({ page }, provide) => {
        const loginPage = new LoginPage(page);
        await page.goto('/');
        await loginPage.login('user', '1234');
        await expect(loginPage.profileButton).toBeVisible();
        await provide(page);
    },

    authedLoginPage: async ({ authedPage }, provide) => {
        await provide(new LoginPage(authedPage));
    },

    loginPage: async ({ page }, provide) => {
        await provide(new LoginPage(page));
    },

    usersPage: async ({ authedPage }, provide) => {
        await provide(new UsersPage(authedPage));
    },

    statusesPage: async ({ authedPage }, provide) => {
        await provide(new StatusesPage(authedPage));
    },

    labelsPage: async ({ authedPage }, provide) => {
        await provide(new LabelsPage(authedPage));
    },

    tasksPage: async ({ authedPage }, provide) => {
        await provide(new TasksPage(authedPage));
    },
});

export { expect };
