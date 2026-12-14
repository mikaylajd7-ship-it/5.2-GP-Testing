const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const checks = [];
function check(label, condition) {
  checks.push({ label, passed: Boolean(condition) });
}

const service = read('src/app/services/users/users.service.ts');
const serviceSpec = read('src/app/services/users/users.service.spec.ts');
const appSpec = read('src/app/app.component.spec.ts');
const homeSpec = read('src/app/home/home.component.spec.ts');
const home = read('src/app/home/home.component.ts');
const template = read('src/app/home/home.component.html');
const routing = read('src/app/app-routing.module.ts');

check('UsersService defines the User type and Observable methods', /export type User/.test(service) && /all\(\): Observable<Array<User>>/.test(service) && /findOne\(id: string\)/.test(service));
check('UsersService contains Jane, Bob, Jim, and Adam', ['Jane', 'Bob', 'Jim', 'Adam'].every(name => service.includes(`name: '${name}'`)));
check('all() returns the employee collection as an observable', /return of\(this\.users\)/.test(service));
check('findOne() searches by the supplied ID', /this\.users\.find\(\(item: User\) => item\.id === id\)/.test(service));
check('Jasmine service tests cover creation, all(), and findOne()', /should be created/.test(serviceSpec) && /should return a collection of users/.test(serviceSpec) && /should return a single user/.test(serviceSpec));
check('Application and Home components each have a creation test', /should create the app/.test(appSpec) && /should create/.test(homeSpec));
check('HomeComponent loads users from UsersService', /this\.usersService\.all\(\)\.subscribe/.test(home));
check('Home template renders each employee with ngFor', /\*ngFor="let user of users"/.test(template));
check('Default route points to HomeComponent', /path: '', component: HomeComponent/.test(routing));
check('Total Jasmine specs in project equals five', (serviceSpec.match(/\bit\s*\(/g) || []).length + (appSpec.match(/\bit\s*\(/g) || []).length + (homeSpec.match(/\bit\s*\(/g) || []).length === 5);

console.log('Angular Testing Project | Source Verification');
console.log('Command: node verification/source-verification.js');
console.log('');
for (const item of checks) console.log(`${item.passed ? 'PASS' : 'FAIL'}  ${item.label}`);
const passed = checks.filter(x => x.passed).length;
console.log('');
console.log(`Result: ${passed}/${checks.length} source checks passed`);
console.log('Scope: static source verification only; this is not a Karma/browser test run.');
if (passed !== checks.length) process.exitCode = 1;
