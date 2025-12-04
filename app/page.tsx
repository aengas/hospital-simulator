'use client';

import { useState } from 'react';
import Link from 'next/link';
import packageJson from '@/package.json';

type Role = 'sekretaer-akuttmottak' | 'sekretaer-poliklinikk' | 'lege-behandler' | 'sykepleierpaapost';
type Difficulty = 'nybegynner' | 'ordinaer' | 'superbruker';
type PatientCount = 10 | 20 | 40;
type DepartmentType = 'somatikk' | 'psykisk-helsevern';

export default function Home() {
  const [selectedRoles, setSelectedRoles] = useState<Set<Role>>(new Set(['sekretaer-akuttmottak', 'sekretaer-poliklinikk' ]));
  const [difficulty, setDifficulty] = useState<Difficulty>('superbruker');
  const [patientCount, setPatientCount] = useState<PatientCount>(10);
  const [selectedDepartmentType, setSelectedDepartmentType] = useState<Set<DepartmentType>>(new Set(['somatikk']));

  function toggleRole(role: Role): void {
    const newRoles = new Set(selectedRoles);
    if (newRoles.has(role)) {
      newRoles.delete(role);
    } else {
      newRoles.add(role);
    }
    setSelectedRoles(newRoles);
  }

  function toggleDepartmentType(departmentType: DepartmentType): void {
    const newDepartmentType = new Set(selectedDepartmentType);
    if (newDepartmentType.has(departmentType)) {
      newDepartmentType.delete(departmentType);
    } else {
      newDepartmentType.add(departmentType);
    }
    setSelectedDepartmentType(newDepartmentType);
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-green-100 to-green-200 p-8">      
      <h1 className="text-8xl font-black text-green-800 mb-2" 
          style={{ 
            textShadow: '4px 4px 0px rgba(0,50,0,0.6), 6px 6px 0px rgba(0,50,0,0.4), 8px 8px 0px rgba(0,50,0,0.2)', 
            letterSpacing: '0.02em'
          }}>
        DIPS quest
      </h1>
      <p className="text-2xl text-green-900 mb-16 mt-4 font-bold">
        Tren på DIPS ved å håndtere pasienter effektivt og samtidig ha det gøy
      </p>

      <Link href="/simulering"
            className="inline-block bg-green-700 hover:bg-green-800 text-white font-bold py-4 px-20 rounded-lg text-xl transition-all shadow-xl hover:shadow-2xl mb-16 border-2 border-green-900"
            style={{
              boxShadow: '0 10px 25px rgba(0, 50, 0, 0.4), 0 6px 12px rgba(0, 50, 0, 0.3), inset 0 -2px 4px rgba(0, 0, 0, 0.2)'
            }}>
        Start
      </Link>

      <div className="flex gap-12 items-start">
        <div>
          <h3 className="font-bold text-green-900 mb-3">Roller</h3>
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedRoles.has('sekretaer-akuttmottak')}
                onChange={() => toggleRole('sekretaer-akuttmottak')}
                className="w-4 h-4"
              />
              <span className="text-green-900 text-sm">Sekretær i akuttmottak</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedRoles.has('sekretaer-poliklinikk')}
                onChange={() => toggleRole('sekretaer-poliklinikk')}
                className="w-4 h-4"
              />
              <span className="text-green-900 text-sm">Sekretær på poliklinikk</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedRoles.has('lege-behandler')}
                onChange={() => toggleRole('lege-behandler')}
                className="w-4 h-4"
              />
              <span className="text-green-900 text-sm">Lege/behandler</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedRoles.has('sykepleierpaapost')}
                onChange={() => toggleRole('sykepleierpaapost')}
                className="w-4 h-4"
              />
              <span className="text-green-900 text-sm">Sykepleier på post</span>
            </label>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-green-900 mb-3">Vanskelighetsgrad</h3>
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={difficulty === 'nybegynner'}
                onChange={() => setDifficulty('nybegynner')}
                className="w-4 h-4"
              />
              <span className="text-green-900 text-sm">Nybegynner</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={difficulty === 'ordinaer'}
                onChange={() => setDifficulty('ordinaer')}
                className="w-4 h-4"
              />
              <span className="text-green-900 text-sm">Ordinær bruker</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={difficulty === 'superbruker'}
                onChange={() => setDifficulty('superbruker')}
                className="w-4 h-4"
              />
              <span className="text-green-900 text-sm">Superbruker</span>
            </label>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-green-900 mb-3">Hvor mange pasienter ønsker du i oppmøtelisten?</h3>
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={patientCount === 10}
                onChange={() => setPatientCount(10)}
                className="w-4 h-4"
              />
              <span className="text-green-900 text-sm">10</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={patientCount === 20}
                onChange={() => setPatientCount(20)}
                className="w-4 h-4"
              />
              <span className="text-green-900 text-sm">20</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={patientCount === 40}
                onChange={() => setPatientCount(40)}
                className="w-4 h-4"
              />
              <span className="text-green-900 text-sm">40</span>
            </label>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-green-900 mb-3">Avdelingstype</h3>
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedDepartmentType.has('somatikk')}
                onChange={() => toggleDepartmentType('somatikk')}
                className="w-4 h-4"
              />
              <span className="text-green-900 text-sm">Somatikk</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedDepartmentType.has('psykisk-helsevern')}
                onChange={() => toggleDepartmentType('psykisk-helsevern')}
                className="w-4 h-4"
              />
              <span className="text-green-900 text-sm">Psykisk helsevern</span>
            </label>
          </div>
        </div>
      </div>

      <div className="fixed bottom-4 right-4 text-xs text-green-700">
        v{packageJson.version}
      </div>
    </div>
  );
}
