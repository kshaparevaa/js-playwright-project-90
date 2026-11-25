class StatusesPage {
    constructor(page){
        this.page = page;
        this.statusMenuLink = page.getByRole('menuitem', {name: 'Task statuses'});
        this.createStatusButton = page.getByRole('link', {name: 'Create'});
        this.statusNameInput = page.locator('input[name="name"]');
        this.slugInput = page.locator('input[name="slug"]');
        this.saveButton = page.getByRole('button', {name: 'Save'});
        this.deleteButton = page.getByRole('button', {name: 'Delete'});
        
        this.slugHeader = page.getByRole('columnheader', { name: 'Slug' });
        this.statusNameHeader = page.getByRole('columnheader', { name: 'Name' });
        this.idHeader = page.getByRole('columnheader', { name: 'id' });
        this.createdAtHeader = page.getByRole('columnheader', { name: 'Created at' });
        this.selectAllCheckbox = page.locator('table thead input[type="checkbox"]');
        this.rowCheckboxes = page.locator('table tbody input[type="checkbox"]');
        this.statusRowLink = page.locator('table tbody td.column-name').first();
        this.alert = page.getByRole('alert');
        this.emptyListTitle = page.getByText('No Task statuses yet', { exact: false });
        this.emptyListSubtitle = page.getByText('Do you want to add one?', { exact: false });

    }
    

async goToCreateStatusForm() {
    await this.statusMenuLink.click();
    await this.createStatusButton.click();
}

async createStatus(name, slug) {
    await this.statusNameInput.fill(name);
    await this.slugInput.fill(slug);
    await this.saveButton.click();
}

async goToEditForm() {
    await this.statusMenuLink.click();
    await this.statusRowLink.click();
}
    async editStatus(name, slug) {
        await this.statusNameInput.fill(name);
        await this.slugInput.fill(slug);
        await this.saveButton.click();
    }

    async deleteFirstStatus() {
        await this.rowCheckboxes.first().click();
        await this.deleteButton.click();
    }

    async deleteAllStatuses() {
        await this.selectAllCheckbox.click();
        await this.deleteButton.click();
    }

}
export { StatusesPage };