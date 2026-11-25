import { test, expect } from './fixtures';

test('Render check', async ({page, loginPage}) => {
    await page.goto('/')
    await expect(loginPage.submitButton).toBeVisible();
})
test('Успешная авторизация', async ({ page, loginPage }) => {
    await page.goto('/');
    await loginPage.login('user', '1234');
    await expect(loginPage.profileButton).toBeVisible();
    await expect(loginPage.tasksMenuLink).toBeVisible();
});

test.describe('Действия авторизованного пользователя', () => {

    test('Успешный выход из приложения', async ({authedLoginPage}) => {
        await authedLoginPage.logout();
        await expect(authedLoginPage.submitButton).toBeVisible();
    });
    
//ПОЛЬЗОВАТЕЛИ

    test('Отображение формы создания пользователя', async ({ usersPage }) => {
        await usersPage.goToCreateForm();
        await expect(usersPage.emailInput).toBeVisible();
        await expect(usersPage.firstNameInput).toBeVisible();
        await expect(usersPage.lastNameInput).toBeVisible();
    });

    test('Успешное создание пользователя', async ({page, usersPage}) =>{
        await usersPage.goToCreateForm();
        await usersPage.createUser('test@test.ru', 'Тест', 'Плейрайтов');

        await expect(usersPage.alert.filter({ hasText: 'Element created' })).toBeVisible();
        await usersPage.usersMenuLink.click();
        await expect(page.getByText('test@test.ru')).toBeVisible();
    })

    test('Просмотр списка пользователей', async ({usersPage}) =>{ 
        await usersPage.usersMenuLink.click();
        await expect(usersPage.idHeader).toBeVisible();
        await expect(usersPage.emailHeader).toBeVisible();
        await expect(usersPage.firstNameHeader).toBeVisible();
        await expect(usersPage.lastNameHeader).toBeVisible();
        await expect(usersPage.createdAtHeader).toBeVisible();
    })

    test('Проверка информации о каждом пользователе', async ({page, usersPage}) =>{
        await usersPage.usersMenuLink.click();

        const expectedUsers = [
            {email: 'john@google.com', firstName: 'John', lastName: 'Doe'},
            {email: 'jack@yahoo.com', firstName: 'Jack', lastName: 'Jons'},
            {email: 'jane@gmail.com', firstName: 'Jane', lastName: 'Smith'},
            {email: 'alice@hotmail.com', firstName: 'Alice', lastName: 'Johnson'},
            {email: 'peter@outlook.com', firstName: 'Peter', lastName: 'Brown'},
            {email: 'sarah@example.com', firstName: 'Sarah', lastName: 'Wilson'},
            {email: 'michael@example.com', firstName: 'Michael', lastName: 'Davis'},
            {email: 'emily@example.com', firstName: 'Emily', lastName: 'Martinez'},
        ];
        for (const user of expectedUsers) {
            await expect(page.getByText(user.email, { exact: true })).toBeVisible();
            await expect(page.getByText(user.firstName, { exact: true })).toBeVisible();
            await expect(page.getByText(user.lastName, { exact: true })).toBeVisible();
        }
    })

    test('Проверка формы редактирования пользователя', async ({usersPage}) =>{    
        await usersPage.goToEditForm();
        await expect(usersPage.emailInput).toBeVisible();
        await expect(usersPage.firstNameInput).toBeVisible();
        await expect(usersPage.lastNameInput).toBeVisible();
        await expect(usersPage.deleteButton).toBeVisible();
        await expect(usersPage.saveButton).toBeDisabled();
    })

    test('Редактирование информации о пользователе c проверкой', async ({page, usersPage}) =>{
        await usersPage.goToEditForm();
        await usersPage.editUser('test@test.ru', 'John1', 'Test');
        await expect(usersPage.alert.filter({ hasText: 'Element updated' })).toBeVisible();
        await expect(page.getByText('John1')).toBeVisible();
    })

    test('Валидация формата email при редактировании пользователя', async ({ usersPage }) => {
        await usersPage.goToEditForm();
        await usersPage.emailInput.fill('email');
        await usersPage.saveButton.click();

        await expect(usersPage.emailFormatError).toBeVisible();
    });

    test('Валидация пустых обязательных полей при редактировании пользователя', async ({ usersPage }) => {
        await usersPage.goToEditForm();
        await usersPage.editUser('', '', '');

        await expect(usersPage.requiredFieldError).toHaveCount(3);
        await usersPage.saveButton.click();
        await expect(usersPage.formInvalidError).toBeVisible();
    });

    test('Проверка выбора для удаления', async ({usersPage}) => {
        await usersPage.usersMenuLink.click();
        await usersPage.firstCheckbox.click();
        await expect(usersPage.deleteButton).toBeVisible();
    })

    test('Удаление одного пользователя', async ({page, usersPage}) => {
        await usersPage.usersMenuLink.click();
        const deletedEmail = await usersPage.userRowLink.textContent();
        await usersPage.deleteFirstUser();
        await expect(usersPage.alert.filter({ hasText: 'Element deleted' })).toBeVisible();
        await expect(page.getByText(deletedEmail, { exact: true })).not.toBeVisible();
    })

    test('Массовое удаление всех пользователей', async ({usersPage}) => {
        await usersPage.usersMenuLink.click();
        await usersPage.deleteAllUsers();
        await expect(usersPage.alert.filter({ hasText: /\d+ elements deleted/ })).toBeVisible();
        await expect(usersPage.emptyListTitle).toBeVisible();
        await expect(usersPage.emptyListSubtitle).toBeVisible();
        await expect(usersPage.createButton).toBeVisible();
    })

//СТАТУСЫ

    test('Корректное отображение формы создания статуса', async ({statusesPage}) => {
        await statusesPage.goToCreateStatusForm();
        await expect(statusesPage.statusNameInput).toBeVisible();
        await expect(statusesPage.slugInput).toBeVisible();
        await expect(statusesPage.saveButton).toBeDisabled();
    })

    test('Успешное создание нового статуса', async ({page, statusesPage}) => {
        await statusesPage.goToCreateStatusForm();
        await statusesPage.createStatus('Тестовый статус', 'test-status');
        await expect(statusesPage.alert.filter({ hasText: 'Element created' })).toBeVisible();
        await expect(statusesPage.deleteButton).toBeVisible();
        await expect(page.getByText('Тестовый статус')).toBeVisible();
    })

    test('Просмотр списка статусов и проверка колонок', async ({statusesPage}) => {
        await statusesPage.statusMenuLink.click();
        await expect(statusesPage.idHeader).toBeVisible();
        await expect(statusesPage.statusNameHeader).toBeVisible();
        await expect(statusesPage.slugHeader).toBeVisible();
        await expect(statusesPage.createdAtHeader).toBeVisible();
    })

    test('Проверка информации о каждом статусе', async ({page, statusesPage}) => {
        await statusesPage.statusMenuLink.click();
        const expectedStatuses = [
            { name: 'Draft', slug: 'draft' },
            { name: 'To Review', slug: 'to_review' },
            { name: 'To Be Fixed', slug: 'to_be_fixed' },
            { name: 'To Publish', slug: 'to_publish' },
            { name: 'Published', slug: 'published' }
        ];

        for (const status of expectedStatuses) {
            await expect(page.getByText(status.name, { exact: true })).toBeVisible();
            await expect(page.getByText(status.slug, { exact: true })).toBeVisible();
        }

    })
    
    test('Корректное отображение формы редактирования статуса', async ({statusesPage}) => {
        await statusesPage.goToEditForm();
        await expect(statusesPage.statusNameInput).toBeVisible();
        await expect(statusesPage.slugInput).toBeVisible();
        await expect(statusesPage.deleteButton).toBeVisible();
        await expect(statusesPage.saveButton).toBeDisabled();
    })

    test('Успешное редактирование статуса', async ({page, statusesPage}) => {
        await statusesPage.goToEditForm();
        await statusesPage.editStatus('UpdatedName', 'updated-slug-text');
        await expect(statusesPage.alert.filter({ hasText: 'Element updated' })).toBeVisible();
        await expect(page.getByText('UpdatedName')).toBeVisible();
        await expect(page.getByText('updated-slug-text')).toBeVisible();
    })

    test('Удаление одного статуса', async ({page, statusesPage}) => {
        await statusesPage.statusMenuLink.click();
        const deletedStatusName = (await statusesPage.statusRowLink.textContent())?.trim() || '';
        await statusesPage.deleteFirstStatus();
        await expect(statusesPage.alert.filter({ hasText: 'Element deleted' })).toBeVisible();
        await expect(page.getByText(deletedStatusName)).not.toBeVisible();
    })

    test('Массовое удаление статусов', async ({statusesPage}) => {
        await statusesPage.statusMenuLink.click();
        await statusesPage.deleteAllStatuses();
        await expect(statusesPage.alert.filter({ hasText: /\d+ elements deleted/ })).toBeVisible();
        await expect(statusesPage.emptyListTitle).toBeVisible();
        await expect(statusesPage.emptyListSubtitle).toBeVisible();
        await expect(statusesPage.createStatusButton).toBeVisible();
    })

// МЕТКИ

    test('Отображение формы создания метки', async ({labelsPage}) => {
        await labelsPage.goToCreateLabelForm();
        await expect(labelsPage.labelNameInput).toBeVisible();
        await expect(labelsPage.saveButton).toBeDisabled();
    })

    test('Успешное создание новой метки', async ({page, labelsPage}) => {
        await labelsPage.goToCreateLabelForm();
        await labelsPage.createLabel('test');
        await expect(labelsPage.alert.filter({ hasText: 'Element created' })).toBeVisible();
        await expect(labelsPage.deleteButton).toBeVisible();
        await expect(labelsPage.saveButton).toBeDisabled();
        await labelsPage.labelsMenuLink.click();
        await expect(page.getByText('test', { exact: true })).toBeVisible();
    })

    test('Просмотр списка меток и проверка колонок', async ({ labelsPage }) => {
        await labelsPage.labelsMenuLink.click();

        await expect(labelsPage.idHeader).toBeVisible();
        await expect(labelsPage.labelNameHeader).toBeVisible();
        await expect(labelsPage.createdAtHeader).toBeVisible();
    });

    test('Проверка информации о каждой метке', async ({ page, labelsPage }) => {
        await labelsPage.labelsMenuLink.click();

        const expectedLabels = ['bug', 'feature', 'enhancement', 'task', 'critical'];
        for (const labelName of expectedLabels) {
            await expect(page.getByText(labelName, { exact: true })).toBeVisible();
        }
    });

     test('Корректное отображение формы редактирования метки', async ({labelsPage}) => {
        await labelsPage.goToEditForm();
        await expect(labelsPage.labelNameInput).toBeVisible();
        await expect(labelsPage.deleteButton).toBeVisible();
        await expect(labelsPage.saveButton).toBeDisabled();
    })

    test('Успешное редактирование метки', async ({page, labelsPage}) => {
        await labelsPage.goToEditForm();
        await labelsPage.editLabel('UpdatedLabel');
        await expect(labelsPage.alert.filter({ hasText: 'Element updated' })).toBeVisible();
        await expect(page.getByText('UpdatedLabel')).toBeVisible();
    })

    test('Удаление одной метки', async ({page, labelsPage}) => {
        await labelsPage.labelsMenuLink.click();
        const deletedLabelName = (await labelsPage.labelsRowLink.textContent())?.trim() || '';
        await labelsPage.deleteFirstLabel();
        await expect(labelsPage.alert.filter({ hasText: 'Element deleted' })).toBeVisible();
        await expect(page.getByText(deletedLabelName)).not.toBeVisible();
    })

    test('Массовое удаление меток', async ({labelsPage}) => {
        await labelsPage.labelsMenuLink.click();
        await labelsPage.deleteAllLabels();
        await expect(labelsPage.alert.filter({ hasText: /\d+ elements deleted/ })).toBeVisible();
        await expect(labelsPage.emptyListTitle).toBeVisible();
        await expect(labelsPage.emptyListSubtitle).toBeVisible();
        await expect(labelsPage.createLabelButton).toBeVisible();
    })

// ЗАДАЧИ

    test('Отображение формы создания задачи', async ({tasksPage}) => {
        await tasksPage.goToCreateTaskForm(); 
        await expect(tasksPage.assigneeSelect).toBeVisible();
        await expect(tasksPage.titleInput).toBeVisible();
        await expect(tasksPage.contentInput).toBeVisible();
        await expect(tasksPage.statusSelect).toBeVisible();
        await expect(tasksPage.labelSelect).toBeVisible();
        await expect(tasksPage.saveButton).toBeDisabled();
    })

    test('Успешное создание задачи', async ({page, tasksPage}) => {
        await tasksPage.goToCreateTaskForm();
        await tasksPage.createTask('тестовая задача', 'тестовый контент');
        await expect(tasksPage.alert.filter({ hasText: 'Element created' })).toBeVisible();
        await expect(tasksPage.deleteButton).toBeVisible();
        await expect(tasksPage.idFieldLabel).toBeVisible();
        await tasksPage.tasksMenuLink.click();
        await expect(page.getByText('тестовая задача', { exact: true })).toBeVisible();
    })

    test('Просмотр информации о задаче', async ({page, tasksPage}) => {
        await tasksPage.goToViewTask('Task 11');
        await expect(page.getByText('Task 11', { exact: true })).toBeVisible();
        await expect(tasksPage.deleteButton).toBeVisible();
    })

    test('Редактирование информации о задаче', async ({page, tasksPage}) => {
        await tasksPage.goToEditTask('Task 11');
        await tasksPage.editTask('Task 11 updated');
        await expect(tasksPage.alert.filter({ hasText: 'Element updated' })).toBeVisible();
        await expect(page.getByText('Task 11 updated', { exact: true })).toBeVisible();
    })

    test('Удаление одной задачи', async ({page, tasksPage}) => {
        await tasksPage.deleteTask('Task 11');
        await expect(tasksPage.alert.filter({ hasText: 'Element deleted' })).toBeVisible();
        await expect(page.getByText('Description of task 11', { exact: true })).not.toBeVisible();
    })

    test('Фильтрация по исполнителю', async ({page, tasksPage}) => {
        await tasksPage.tasksMenuLink.click();
        await expect(page.getByText('Task 5', { exact: true })).toBeVisible();
        await expect(page.getByText('Task 7', { exact: true })).toBeVisible();
        await tasksPage.filterByAssignee('john@google.com');
        await expect(page.getByText('Task 5', { exact: true })).toBeVisible();
        await expect(page.getByText('Task 7', { exact: true })).not.toBeVisible();;
    });

    test('Фильтрация по статусу задачи', async ({page, tasksPage}) => {
        await tasksPage.tasksMenuLink.click();
        await expect(page.getByText('Task 11', { exact: true })).toBeVisible();
        await expect(page.getByText('Task 12', { exact: true })).toBeVisible();
        await tasksPage.filterByStatus('Draft');
        await expect(page.getByText('Task 11', { exact: true })).toBeVisible();
        await expect(page.getByText('Task 12', { exact: true })).not.toBeVisible();
    });

    test('Фильтрация по метке', async ({page, tasksPage}) => {
        await tasksPage.tasksMenuLink.click();
        await expect(page.getByText('Task 7', { exact: true })).toBeVisible();
        await expect(page.getByText('Task 1', { exact: true })).toBeVisible();
        await tasksPage.filterByLabel('Bug');
        await expect(page.getByText('Task 7', { exact: true })).toBeVisible();
        await expect(page.getByText('Task 1', { exact: true })).not.toBeVisible();
    });

    test('Фильтрация по всем параметрам', async ({page, tasksPage}) => {
        await tasksPage.tasksMenuLink.click();
        await expect(page.getByText('Task 7', { exact: true })).toBeVisible();
        await tasksPage.filterByAssignee('jane@gmail.com');
        await tasksPage.filterByStatus('To Review');
        await tasksPage.filterByLabel('Bug');
        await expect(tasksPage.getColumn('To Review').getByText('Task 7', { exact: true })).toBeVisible();
        await tasksPage.goToViewTask('Task 7');
        await expect(page.getByText('jane@gmail.com', { exact: true })).toBeVisible();
        await expect(tasksPage.getTaskLabel('bug')).toBeVisible();
    });

    test('Перетаскивание карточки', async ({page, tasksPage}) => {
        await tasksPage.tasksMenuLink.click();
        await expect(page.getByText('Task 11', { exact: true })).toBeVisible();
        await tasksPage.moveTaskToColumn('Task 11');
        await expect(tasksPage.getColumn('To Review').getByText('Task 11', { exact: true })).toBeVisible();
    });

});