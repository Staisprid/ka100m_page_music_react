
// export interface StudentShortInfo {
//   id: number;
//   name: string;
//   level: string;
//   averageGrade: number;
// //   photoUrl?: string;
// }


// export const fetchStudentsFromGoogleSheets = async (): Promise<StudentShortInfo[]> => {
//   const sheetUrl = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRnFpWxm_aRADCpLIiFrLtmxDCvvLMqAr8PvjU5M_8zdDxa9T2CCGPjDgoq8SLOK7d-GK8k9Bb1lqYs/pub?output=csv';
//   // Добавляем параметр времени для предотвращения кэширования
//   const urlWithCacheBust = `${sheetUrl}&t=${Date.now()}`;

//   try {
//     const response = await fetch(urlWithCacheBust, {
//       headers: {
//         'Cache-Control': 'no-cache',
//         'Pragma': 'no-cache'
//       }
//     });
//     if (!response.ok) {
//       throw new Error('Ошибка загрузки данных из Google Таблицы');
//     }

//     const csvText = await response.text();
//     return parseCSVToStudents(csvText);
//   } catch (error) {
//     console.error('Ошибка при загрузке данных:', error);
//     return [];
//   }
// };

// const parseCSVToStudents = (csv: string): StudentShortInfo[] => {
//   const lines = csv.split('\n').map(line => line.trim()).filter(line => line.length > 0);
//   if (lines.length < 2) return [];

//   const headers = lines[0].split(',').map(header => header.trim().toLowerCase());

//   return lines.slice(1).map(line => {
//     const values = line.split(',').map(value => value.trim());
//     const student: StudentShortInfo = {
//       id: parseInt(values[headers.indexOf('id')], 10) || 0,
//       name: values[headers.indexOf('name')] || 'Неизвестно',
//       averageGrade: parseFloat(values[headers.indexOf('averagegrade')]) || 0,
//       level: values[headers.indexOf('level')] || 'Новичок',
//     //   photoUrl: values[headers.indexOf('photourl')] || undefined,
//     };
//     return student;
//   }).filter(student => student.id > 0 && !isNaN(student.averageGrade));
// };




export interface Student {
  id: number;
  name: string;
  age?: number;
  level: string;
  photoUrl: string;
  averageGrade: number;
  grades: {
    subject: string;
    grade: number;
    progress: number;
    imgProgress?: string;
    imgShadow?: string;
  }[];
  completedLessons: {
    subject: string;
    lessonName: string;
    date: string;
    grade: number | null;
  }[];
}

export const fetchStudentsFromGoogleSheets = async (): Promise<Student[]> => {
  const sheetUrl = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRnFpWxm_aRADCpLIiFrLtmxDCvvLMqAr8PvjU5M_8zdDxa9T2CCGPjDgoq8SLOK7d-GK8k9Bb1lqYs/pub?output=csv'; // Вставьте ссылку из шага 1

  try {
    const response = await fetch(sheetUrl);
    if (!response.ok) {
      throw new Error('Ошибка загрузки данных из Google Таблицы');
    }

    const csvText = await response.text();
    return parseCSVToStudents(csvText);
  } catch (error) {
    console.error('Ошибка при загрузке данных:', error);
    return [];
  }
};

const parseCSVToStudents = (csv: string): Student[] => {
  const lines = csv.split('\n');
  const headers = lines[0].split(',').map(header => header.trim());;

  return lines.slice(1).map(line => {
    if (!line.trim()) return null; // Пропускаем пустые строки

    const values = line.split(',').map(header => header.trim());;
    const student: Student = {
      id: parseInt(values[headers.indexOf('id')], 10),
      name: values[headers.indexOf('name')],
      age: values[headers.indexOf('age')] ? parseInt(values[headers.indexOf('age')], 10) : undefined,
      level: values[headers.indexOf('level')] || 'Новичок',
      photoUrl: values[headers.indexOf('photoUrl')] || '',
      averageGrade: parseFloat(
        values[headers.indexOf('averageGrade')]
          .replace(',', '.') // заменяем запятую на точку
          .replace(/[^\d.]/g, '') // убираем все нечисловые символы, кроме точки
      ) || 0, // если не получилось распарсить — ставим 0
      grades: JSON.parse(values[headers.indexOf('grades')] || '[]'),
      completedLessons: JSON.parse(values[headers.indexOf('completedLessons')] || '[]')
    };
    // Проверяем, что ID корректный
    if (isNaN(student.id)) return null;

    return student;
  }).filter((student): student is Student => student !== null);
};