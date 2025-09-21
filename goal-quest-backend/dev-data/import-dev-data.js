import { connect, disconnect } from 'mongoose';
import { readFileSync } from 'node:fs';
import { Goal } from '../src/modules/goal/goalModel.js';
import { User } from '../src/modules/user/userModel.js';

const usersJson = readFileSync('./dev-data/users.json', 'utf-8');
const goalsJson = readFileSync('./dev-data/goals.json', 'utf-8');

await connect('mongodb://127.0.0.1:27017/goalquestdb');

async function importData() {
  await User.create(JSON.parse(usersJson));
  await Goal.create(JSON.parse(goalsJson));
  console.log('Data imported successfully.');
  disconnect();
}

importData();
