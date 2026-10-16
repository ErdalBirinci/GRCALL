const FIRST_NAMES = ['John', 'Jane', 'Alice', 'Bob', 'Charlie', 'Diana', 'Eve', 'Frank', 'Grace', 'Heidi'];
const LAST_NAMES = ['Smith', 'Doe', 'Jones', 'Brown', 'Davis', 'Miller', 'Wilson', 'Moore', 'Taylor', 'Anderson'];
const DOMAINS = ['email.com', 'test.net', 'company.org', 'mail.co'];

function rand<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

export function generateDataSamples(sprintId: number, count: number = 10, includeAnomalies: boolean = false): any[] {
  const samples = [];
  for (let i = 0; i < count; i++) {
    const fName = rand(FIRST_NAMES);
    const lName = rand(LAST_NAMES);
    
    const sample: Record<string, any> = {
      id: `USR-${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`,
      age: Math.floor(Math.random() * 40) + 18,
      income: Math.floor(Math.random() * 100000) + 30000,
      yearsOfExperience: Math.floor(Math.random() * 20),
    };

    if (includeAnomalies && Math.random() > 0.7) {
      sample.isCorrupted = true;
      if (Math.random() > 0.5) {
        sample.age = -15;
      } else {
        sample.income = "NaN_ERR_CORRUPT";
      }
    }

    // Add some PII randomly, increasing frequency and type with sprintId
    if (Math.random() > 0.3) {
      sample.email = `${fName.toLowerCase()}.${lName.toLowerCase()}@${rand(DOMAINS)}`;
    }
    if (Math.random() > 0.4) {
      sample.phone = `${Math.floor(100 + Math.random() * 899)}-${Math.floor(1000 + Math.random() * 8999)}`;
    }
    if (sprintId > 2 && Math.random() > 0.5) {
      sample.ssn = `${Math.floor(100 + Math.random() * 899)}-${Math.floor(10 + Math.random() * 89)}-${Math.floor(1000 + Math.random() * 8999)}`;
    }
    if (sprintId > 4 && Math.random() > 0.6) {
      sample.credit_card = `4${Math.floor(1000 + Math.random() * 8999)}-${Math.floor(1000 + Math.random() * 8999)}-${Math.floor(1000 + Math.random() * 8999)}-${Math.floor(1000 + Math.random() * 8999)}`;
    }
    if (sprintId > 6 && Math.random() > 0.7) {
      sample.name = `${fName} ${lName}`;
    }

    samples.push(sample);
  }
  return samples;
}
