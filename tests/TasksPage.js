import { expect } from '@playwright/test';
class TasksPage {
    constructor(page){
        this.page = page;
        this.tasksMenuLink = page.getByRole('menuitem', {name: 'Tasks'});
        this.createTaskButton = page.getByRole('link', {name: 'Create'});
        this.editTaskButton = page.getByRole('link', {name: 'Edit'});
        this.showTaskButton = page.getByRole('link', {name: 'Show'});
        this.saveButton = page.getByRole('button', {name: 'Save'});
        this.deleteButton = page.getByRole('button', {name: 'Delete'});
        this.assigneeSelect = page.getByRole('combobox', { name: 'Assignee' });
        this.statusSelect = page.getByRole('combobox', { name: 'Status' });
        this.labelSelect = page.getByRole('combobox', { name: 'Label' });
        this.titleInput = page.locator('input[name="title"]');
        this.contentInput = page.locator('textarea[name="content"]');
        this.assigneeFilter = page.getByRole('combobox', { name: 'Assignee' });
        this.statusFilter = page.getByRole('combobox', { name: 'Status' });
        this.labelFilter = page.getByRole('combobox', { name: 'Label' });
        this.alert = page.getByRole('alert');
        this.idFieldLabel = page.getByText('Id', { exact: true });
    }

    async goToCreateTaskForm() {
        await this.tasksMenuLink.click();
        await this.createTaskButton.click();
    }

    async createTask(title, content) {
        await this.titleInput.fill(title);
        await this.contentInput.fill(content);
        await this.assigneeSelect.click();
        await this.page.getByRole('option', { name: 'john@google.com' }).click();
        await this.statusSelect.click();
        await this.page.getByRole('option', { name: 'Draft' }).click();
        await this.labelSelect.click();
        await this.page.getByRole('option', { name: 'task' }).click();
        await this.page.keyboard.press('Escape');
        await expect(this.saveButton).toBeEnabled(); 
        await this.saveButton.click();
    }

    async goToViewTask(taskName) {
        await this.tasksMenuLink.click();
        await this.getTaskCard(taskName).getByRole('link', { name: 'Show' }).click();
    }

    async goToEditTask(taskName) {
        await this.tasksMenuLink.click();
        await this.getTaskCard(taskName).getByRole('link', { name: 'Edit' }).click();
    }
    
    getColumn(columnName) {
        return this.page.getByRole('heading', { name: columnName, exact: true }).locator('..');
    }

    getTaskCard(taskName) {
        return this.page.getByRole('button', { name: new RegExp(taskName) });
    }

    getTaskLabel(labelName) {
        return this.page.locator('span.MuiChip-label', { hasText: labelName });
    }

    async filterByAssignee(name) {
        await this.tasksMenuLink.click();
        await this.assigneeFilter.waitFor({ state: 'visible' });
        await this.assigneeFilter.click();
        await this.page.getByRole('option', { name }).waitFor({ state: 'visible' });
        await this.page.getByRole('option', { name }).click();
    }

    async filterByStatus(status) {
        await this.tasksMenuLink.click();
        await this.statusFilter.click();
        await this.page.getByRole('option', { name: status }).click();
    }

    async filterByLabel(label) {
        await this.tasksMenuLink.click();
        await this.labelFilter.click();
        await this.page.getByRole('option', { name: label }).click();
    }

    async moveTaskToColumn(taskName) {
        const taskCard = this.getTaskCard(taskName)
        await taskCard.focus();
        await this.page.keyboard.press('Space');
        await this.page.keyboard.press('ArrowRight');
        await this.page.keyboard.press('Space');
    }
    
    async editTask(newTitle) {
        await this.titleInput.fill(newTitle);
        await this.saveButton.click();
    }

    async deleteTask(taskName) {
        await this.goToEditTask(taskName);
        await this.deleteButton.waitFor({ state: 'visible' });
        await this.deleteButton.click();
    }

}
export { TasksPage };