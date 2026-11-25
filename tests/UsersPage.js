class UsersPage {
    constructor(page){
        this.page = page;
        this.usersMenuLink = page.getByRole('menuitem', { name: 'Users' });
        this.createButton = page.getByRole('link', {name: 'Create'});
        this.emailInput = page.locator('input[name="email"]');
        this.firstNameInput = page.locator('input[name="firstName"]');
        this.lastNameInput = page.locator('input[name="lastName"]');
        this.saveButton = page.getByRole('button', {name: 'Save'});
        this.userRowLink = page.locator('table tbody td.column-email').first();
        this.deleteButton = page.getByRole('button', {name: 'Delete'});
        this.emailHeader = page.getByRole('columnheader', { name: 'Email' });
        this.firstNameHeader = page.getByRole('columnheader', { name: 'First name' });
        this.lastNameHeader = page.getByRole('columnheader', { name: 'Last name' });
        this.idHeader = page.getByRole('columnheader', { name: 'id' });
        this.createdAtHeader = page.getByRole('columnheader', { name: 'Created at' });
        this.firstCheckbox = page.locator('table tbody input[type="checkbox"]').first();
        this.selectAllCheckbox = page.getByRole('checkbox', {name: 'Select all'});
        this.rowCheckboxes = page.locator('table tbody input[type="checkbox"]');
        this.alert = page.getByRole('alert');
        this.emptyListTitle = page.getByText('No Users yet', { exact: false });
        this.emptyListSubtitle = page.getByText('Do you want to add one?', { exact: false });
        this.emailFormatError = page.getByText('Incorrect email format');
        this.requiredFieldError = page.getByText('Required');
        this.formInvalidError = page.getByText('The form is not valid. Please check for errors');

    }

    async goToCreateForm() {
        await this.usersMenuLink.click(); 
        await this.createButton.click();

    }
    
    async createUser(email, firstName, lastName) {
    await this.emailInput.fill(email);
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.saveButton.click();
    }

  async goToEditForm() {
    await this.usersMenuLink.click();
    await this.userRowLink.click();
    }

  async editUser(email, firstName, lastName) {
        await this.emailInput.fill(email);
        await this.firstNameInput.fill(firstName);
        await this.lastNameInput.fill(lastName);
        await this.saveButton.click();
    }

    async deleteFirstUser() {
        await this.firstCheckbox.click();
        await this.deleteButton.click();
    }

    async deleteAllUsers() {
        await this.selectAllCheckbox.click();
        await this.deleteButton.click();
    }
}
export { UsersPage };