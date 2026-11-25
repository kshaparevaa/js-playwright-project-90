class LabelsPage {
    constructor(page){
        this.page = page;
        this.labelsMenuLink = page.getByRole('menuitem', {name: 'Labels'});
        this.createLabelButton = page.getByRole('link', {name: 'Create'});
        this.labelNameInput = page.locator('input[name="name"]');
        this.saveButton = page.getByRole('button', {name: 'Save'});
        this.deleteButton = page.getByRole('button', {name: 'Delete'});
        this.idHeader = page.getByRole('columnheader', { name: 'id' });
        this.labelNameHeader = page.getByRole('columnheader', { name: 'Name' });
        this.createdAtHeader = page.getByRole('columnheader', { name: 'Created at' });
        this.selectAllCheckbox = page.locator('table thead input[type="checkbox"]');
        this.rowCheckboxes = page.locator('table tbody input[type="checkbox"]');
        this.labelsRowLink = page.locator('table tbody td.column-name').first();
        this.alert = page.getByRole('alert');
        this.emptyListTitle = page.getByText('No labels yet', { exact: false });
        this.emptyListSubtitle = page.getByText('Do you want to add one?', { exact: false });

    }
    

async goToCreateLabelForm() {
    await this.labelsMenuLink.click();
    await this.createLabelButton.click();
}

async createLabel(name) {
    await this.labelNameInput.fill(name);
    await this.saveButton.click();
}

async goToEditForm() {
    await this.labelsMenuLink.click();
    await this.labelsRowLink.click();
}
    async editLabel(name) {
        await this.labelNameInput.fill(name);
        await this.saveButton.click();
    }

    async deleteFirstLabel() {
        await this.rowCheckboxes.first().click();
        await this.deleteButton.click();
    }

    async deleteAllLabels() {
        await this.selectAllCheckbox.click();
        await this.deleteButton.click();
    }


}
export { LabelsPage };