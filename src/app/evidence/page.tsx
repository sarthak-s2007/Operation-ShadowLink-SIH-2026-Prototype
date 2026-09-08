'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  FileText,
  Sparkles,
  Shield,
  User,
  Car,
  MapPin,
  Scale,
  CreditCard,
  Phone,
  CheckCircle,
  AlertCircle,
  ExternalLink,
  RotateCcw,
  ArrowRight,
  Copy,
  Binary,
} from 'lucide-react';
import { networkData } from '@/lib/mockData';

interface ExtractedEntity {
  text: string;
  type: 'Person' | 'Vehicle' | 'Location' | 'LegalSection' | 'Account' | 'Phone' | 'Amount';
  detail?: string;
  matchedNodeId?: string;
  matchedRole?: string;
  matchedRisk?: number;
}

const SAMPLE_FIRS = [
  {
    id: 'sample-1',
    title: 'FIR No. 412/2026 - Hawala Racket & Mule Network (Navi Mumbai)',
    text: `FIRST INFORMATION REPORT (Under Section 154 Cr.P.C / BNSS 173)
POLICE STATION: Taloja Industrial Zone, Navi Mumbai Police Commissionerate
CRIME REGISTER NO: 412/2026 | DATE OF REPORT: 14-Aug-2026

1. COMPLAINANT / INFORMANT: Inspector K. V. Salunkhe, Anti-Hawala Cell, Crime Branch.
2. DATE & TIME OF OCCURRENCE: 10-Aug-2026 to 14-Aug-2026.
3. PLACE OF OCCURRENCE: Warehouse Complex, MIDC Taloja, Navi Mumbai.

4. ACCUSED PERSONS:
(i) Vikram Rajan @ "Cobra" (Primary Syndicate Controller)
(ii) Arjun Malik @ "Handler" (Broker & Logistical Coordinator)
(iii) Sameer Khan @ "Chhota" (Operating Mule Account)
(iv) Farhan Qureshi @ "Phantom" (Absconding Operative)

5. DETAILS OF VEHICLES & ASSETS:
A Toyota Fortuner (Black) bearing vehicle registration number MH-12-XX-1234 was observed entering the Warehouse Complex on multiple occasions during midnight hours.

6. FINANCIAL & TELECOM EVIDENCE:
Accused individuals were executing unauthorized financial transfers utilizing State Bank of India account SBIN00034521 and Punjab National Bank account PNB000066789. Initial structured transfers totaling ₹5,00,000 were moved rapidly before a circular return payment of ₹8,00,000 was initiated. Intercepts revealed contact via mobile line +91 98204 31567 and +91 88765 43210.

7. STATUTORY SECTIONS INVOKED:
Sections invoked under the Bharatiya Nyaya Sanhita (BNS) and Indian Penal Code (IPC):
IPC Section 420 (Cheating and Dishonestly Inducing Delivery of Property)
IPC Section 120B (Punishment of Criminal Conspiracy)
BNS Section 318 (Cheating and Dishonest Inducement)
BNS Section 61 (Criminal Conspiracy)
BNS Section 111 (Organized Crime Syndicate Operation)`,
  },
  {
    id: 'sample-2',
    title: 'FIR No. 189/2026 - Forged Instruments & Real Estate Laundering (Lonavala)',
    text: `FIRST INFORMATION REPORT (Under Section 154 Cr.P.C / BNSS 173)
POLICE STATION: Lonavala Rural, Pune District
CRIME REGISTER NO: 189/2026 | DATE OF OCCURRENCE: 18-Aug-2026

1. COMPLAINANT: Sub-Divisional Police Officer, Lonavala Division.
2. LOCATION OF RAID: Private Farmhouse, Tungarli, Lonavala.

3. SUSPECTS INTERCEPTED:
(i) Priya Deshmukh @ "Madam D" (Syndicate Broker & Fund Handler)
(ii) Rajesh Patil @ "Dada" (Prior Arrest Record / Co-Accused)
(iii) Ritu Chauhan (Operative Liaison)

4. EVIDENCE COLLECTED:
White Innova bearing registration DL-01-YY-5678 intercepted at the premises carrying forged transaction ledgers linked to HDFC Bank account HDFC00017890 and ICICI Bank account ICIC00022345. Financial instruments worth ₹18,00,000 recovered from suspect possession. Communications logged with encrypted SIM +91 77001 98765.

5. SECTIONS INVOKED:
IPC Section 467 (Forgery of Valuable Security)
IPC Section 468 (Forgery for Purpose of Cheating)
IPC Section 471 (Using as Genuine a Forged Document)
BNS Section 316 (Criminal Breach of Trust)
BNS Section 336 (Forgery and Counterfeiting)`,
  },
  {
    id: 'sample-3',
    title: 'Intelligence Intercept - Inter-State Call & Money Smurfing (NCRB Matrix)',
    text: `SECRET // INTELLIGENCE SURVEILLANCE LOG // NCRB CYBER DIVISION
TARGET IDENTIFIER: T-882 // OPERATION SHADOWLINK
DATE OF INTERCEPT: 22-Aug-2026 23:15 IST

SUMMARY OF INTERCEPTED TRANSCRIPT:
Direct telecommunication intercepted between primary line +91 98204 31567 registered to Vikram Rajan and handler Arjun Malik. Discussion centered around liquidating accounts Axis Bank AXIS00011122 and Kotak Mahindra Bank KOTK00033344. Suspects agreed to meet at Warehouse Complex in Navi Mumbai using vehicle KA-03-ZZ-9012 (Grey Scorpio). 

Operational disbursement of ₹25,00,000 confirmed to operative Vijay Singh @ "Tiger" under IPC Section 120B and BNS Section 111. All communications redirected through burner +91 70123 45678.`,
  },
];

// Extraction dictionary & patterns
const KNOWN_ENTITIES: {
  persons: { name: string; alias?: string; id: string; role: string; risk: number }[];
  vehicles: { number: string; model: string; id: string }[];
  locations: { name: string; alias: string; id: string }[];
  legalSections: { code: string; title: string }[];
} = {
  persons: [
    { name: 'Vikram Rajan', alias: 'Cobra', id: 's-001', role: 'Kingpin', risk: 95 },
    { name: 'Arjun Malik', alias: 'Handler', id: 's-002', role: 'Broker', risk: 88 },
    { name: 'Priya Deshmukh', alias: 'Madam D', id: 's-003', role: 'Broker', risk: 85 },
    { name: 'Rajesh Patil', alias: 'Dada', id: 's-004', role: 'Operative', risk: 72 },
    { name: 'Meera Kulkarni', alias: 'Silent', id: 's-005', role: 'Operative', risk: 65 },
    { name: 'Sameer Khan', alias: 'Chhota', id: 's-006', role: 'Mule', risk: 78 },
    { name: 'Rohit Sharma', alias: 'Batsman', id: 's-007', role: 'Mule', risk: 70 },
    { name: 'Deepak Yadav', alias: 'DY', id: 's-008', role: 'Mule', risk: 74 },
    { name: 'Anita Verma', alias: 'Rani', id: 's-009', role: 'Mule', risk: 72 },
    { name: 'Farhan Qureshi', alias: 'Phantom', id: 's-010', role: 'Mule', risk: 76 },
    { name: 'Vijay Singh', alias: 'Tiger', id: 's-014', role: 'Operative', risk: 60 },
    { name: 'Ritu Chauhan', alias: 'RC', id: 's-018', role: 'Operative', risk: 58 },
  ],
  vehicles: [
    { number: 'MH-12-XX-1234', model: 'Toyota Fortuner (Black)', id: 'v-001' },
    { number: 'DL-01-YY-5678', model: 'Toyota Innova (White)', id: 'v-002' },
    { number: 'KA-03-ZZ-9012', model: 'Mahindra Scorpio (Grey)', id: 'v-003' },
  ],
  locations: [
    { name: 'Warehouse Complex', alias: 'MIDC Taloja, Navi Mumbai', id: 'l-001' },
    { name: 'Navi Mumbai', alias: 'Industrial Zone', id: 'l-001' },
    { name: 'Private Farmhouse', alias: 'Tungarli, Lonavala', id: 'l-002' },
    { name: 'Lonavala', alias: 'Pune District', id: 'l-002' },
  ],
  legalSections: [
    { code: 'IPC Section 420', title: 'Cheating & Dishonest Property Delivery' },
    { code: 'IPC Section 120B', title: 'Criminal Conspiracy' },
    { code: 'IPC Section 467', title: 'Forgery of Valuable Security' },
    { code: 'IPC Section 468', title: 'Forgery for Cheating' },
    { code: 'IPC Section 471', title: 'Using Forged Document as Genuine' },
    { code: 'BNS Section 318', title: 'Cheating (Bharatiya Nyaya Sanhita)' },
    { code: 'BNS Section 61', title: 'Criminal Conspiracy (BNS)' },
    { code: 'BNS Section 111', title: 'Organized Crime Syndicate Operation' },
    { code: 'BNS Section 316', title: 'Criminal Breach of Trust (BNS)' },
    { code: 'BNS Section 336', title: 'Forgery & Counterfeiting (BNS)' },
  ],
};

export default function EvidencePage() {
  const [inputText, setInputText] = useState(SAMPLE_FIRS[0].text);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  const [extractedEntities, setExtractedEntities] = useState<ExtractedEntity[]>([]);
  const [ingestedSuccess, setIngestedSuccess] = useState(false);

  // Run entity extraction NLP
  const handleAnalyze = () => {
    setIsAnalyzing(true);
    setIngestedSuccess(false);

    setTimeout(() => {
      const results: ExtractedEntity[] = [];
      const lower = inputText.toLowerCase();

      // 1. Extract Persons
      KNOWN_ENTITIES.persons.forEach((p) => {
        if (lower.includes(p.name.toLowerCase()) || (p.alias && lower.includes(p.alias.toLowerCase()))) {
          results.push({
            text: p.name,
            type: 'Person',
            detail: p.alias ? `Moniker: "${p.alias}"` : undefined,
            matchedNodeId: p.id,
            matchedRole: p.role,
            matchedRisk: p.risk,
          });
        }
      });

      // 2. Extract Vehicles
      KNOWN_ENTITIES.vehicles.forEach((v) => {
        if (inputText.includes(v.number) || lower.includes(v.model.toLowerCase())) {
          results.push({
            text: v.number,
            type: 'Vehicle',
            detail: v.model,
            matchedNodeId: v.id,
          });
        }
      });

      // 3. Extract Locations
      KNOWN_ENTITIES.locations.forEach((loc) => {
        if (lower.includes(loc.name.toLowerCase())) {
          if (!results.some((r) => r.text === loc.name)) {
            results.push({
              text: loc.name,
              type: 'Location',
              detail: loc.alias,
              matchedNodeId: loc.id,
            });
          }
        }
      });

      // 4. Extract Legal Sections
      KNOWN_ENTITIES.legalSections.forEach((sec) => {
        if (inputText.includes(sec.code)) {
          results.push({
            text: sec.code,
            type: 'LegalSection',
            detail: sec.title,
          });
        }
      });

      // 5. Extract Phone Numbers via regex (+91 ...)
      const phoneRegex = /\+91\s?[6-9]\d{4}\s?\d{5}/g;
      const phoneMatches = inputText.match(phoneRegex);
      if (phoneMatches) {
        phoneMatches.forEach((ph) => {
          if (!results.some((r) => r.text === ph)) {
            results.push({
              text: ph,
              type: 'Phone',
              detail: 'Mobile Intercept Line',
            });
          }
        });
      }

      // 6. Extract Bank Accounts via regex
      const bankRegex = /\b(SBIN|HDFC|ICIC|PNB|AXIS|KOTK|YESB|BOB|CNRB|INDB)\d{7,10}\b/g;
      const bankMatches = inputText.match(bankRegex);
      if (bankMatches) {
        bankMatches.forEach((acc) => {
          if (!results.some((r) => r.text === acc)) {
            results.push({
              text: acc,
              type: 'Account',
              detail: 'Structured Bank Ledger',
            });
          }
        });
      }

      // 7. Extract Amounts (₹...)
      const amountRegex = /₹\s?[\d,]+(\s?(?:Lakhs?|Crores?|Cr|L))?/g;
      const amountMatches = inputText.match(amountRegex);
      if (amountMatches) {
        amountMatches.forEach((amt) => {
          if (!results.some((r) => r.text === amt)) {
            results.push({
              text: amt,
              type: 'Amount',
              detail: 'Flagged Illicit Capital',
            });
          }
        });
      }

      setExtractedEntities(results);
      setIsAnalyzing(false);
      setHasAnalyzed(true);
    }, 350);
  };

  const handleLoadSample = (sampleText: string) => {
    setInputText(sampleText);
    setHasAnalyzed(false);
    setIngracted(false);
    setIngestedSuccess(false);
  };

  const setIngracted = (_val: boolean) => {};

  // Group entities by type
  const personEntities = extractedEntities.filter((e) => e.type === 'Person');
  const vehicleEntities = extractedEntities.filter((e) => e.type === 'Vehicle');
  const locationEntities = extractedEntities.filter((e) => e.type === 'Location');
  const legalEntities = extractedEntities.filter((e) => e.type === 'LegalSection');
  const financialEntities = extractedEntities.filter(
    (e) => e.type === 'Account' || e.type === 'Amount'
  );
  const phoneEntities = extractedEntities.filter((e) => e.type === 'Phone');

  return (
    <div className="h-full overflow-y-auto bg-zinc-950 text-slate-200 p-6 space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-zinc-800 pb-5">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-slate-100 tracking-tight">
              FIR Ingestion & NLP Entity Extraction
            </h1>
            <span className="font-mono text-xs px-2 py-0.5 rounded bg-fuchsia-500/10 text-fuchsia-400 border border-fuchsia-500/30 font-bold">
              LEGAL ENTITY PARSER
            </span>
          </div>
          <p className="text-zinc-400 text-sm mt-1">
            Ingest raw FIR reports, telecommunication intercepts, and case dockets to parse criminal entities, legal sections, and vehicles.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-300 hover:text-white text-xs font-semibold transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 text-cyan-400" />
            <span>Open Graph Canvas</span>
          </Link>
        </div>
      </div>

      {/* Sample FIR Quick Selectors */}
      <div className="p-4 rounded-xl bg-zinc-900/50 border border-zinc-800 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider font-semibold">
            Pre-Loaded Police FIR Dockets (Click to Ingest):
          </span>
          <span className="text-[10px] text-zinc-500 font-mono">3 TEMPLATES READY</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
          {SAMPLE_FIRS.map((sample, idx) => (
            <button
              key={sample.id}
              onClick={() => handleLoadSample(sample.text)}
              className="text-left p-3 rounded-lg bg-zinc-950 border border-zinc-800 hover:border-cyan-500/50 hover:bg-cyan-950/20 transition-all group"
            >
              <div className="flex items-center justify-between text-[10px] font-mono text-cyan-400 mb-1">
                <span>DOCKET 0{idx + 1}</span>
                <span className="text-zinc-600 group-hover:text-cyan-400">&rarr; LOAD</span>
              </div>
              <div className="text-xs font-semibold text-slate-200 line-clamp-1 group-hover:text-cyan-300">
                {sample.title}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Two-Column Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: FIR Text Editor (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/40 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-cyan-400" />
                <span className="font-bold text-slate-200 uppercase tracking-wide">
                  Investigator Report Input
                </span>
              </div>
              <div className="flex items-center gap-3 text-[11px] font-mono text-zinc-500">
                <span>{inputText.length} characters</span>
                <span>{inputText.split('\n').length} lines</span>
              </div>
            </div>

            <textarea
              value={inputText}
              onChange={(e) => {
                setInputText(e.target.value);
                setHasAnalyzed(false);
              }}
              rows={16}
              placeholder="Paste raw First Information Report (FIR), CDR transcripts, or charge sheet text here..."
              className="w-full bg-zinc-950 border border-zinc-800 rounded-lg p-4 font-mono text-xs text-slate-200 placeholder:text-zinc-700 focus:outline-none focus:ring-1 focus:ring-cyan-500/50 focus:border-cyan-500/50 leading-relaxed resize-y"
            />

            {/* Action Buttons Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                onClick={() => {
                  setInputText('');
                  setHasAnalyzed(false);
                  setExtractedEntities([]);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 text-xs font-medium transition-colors"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Clear Text</span>
              </button>

              <button
                onClick={handleAnalyze}
                disabled={isAnalyzing || !inputText.trim()}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-cyan-500 text-black hover:bg-cyan-400 font-bold text-xs tracking-wide transition-all shadow-md shadow-cyan-500/20 disabled:opacity-40 disabled:cursor-not-allowed"
              >
                <Sparkles className={`w-4 h-4 ${isAnalyzing ? 'animate-spin' : ''}`} />
                <span>{isAnalyzing ? 'Parsing Document...' : 'Analyze & Extract Entities'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Entity Extraction Results (5 cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-4 rounded-xl border border-zinc-800 bg-zinc-900/40 space-y-4">
            <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
              <div className="flex items-center gap-2">
                <Binary className="w-4 h-4 text-fuchsia-400" />
                <h3 className="font-bold text-sm text-slate-100 uppercase tracking-wide">
                  Parsed Entities
                </h3>
              </div>
              <span className="font-mono text-xs px-2 py-0.5 rounded bg-zinc-800 text-zinc-400">
                {extractedEntities.length} EXTRACTED
              </span>
            </div>

            {/* If not yet analyzed */}
            {!hasAnalyzed && (
              <div className="p-10 text-center text-zinc-500 space-y-3">
                <Sparkles className="w-10 h-10 mx-auto text-zinc-700" />
                <div className="text-sm font-semibold text-zinc-400">No Analysis Executed</div>
                <p className="text-xs text-zinc-500 leading-relaxed max-w-xs mx-auto">
                  Click &ldquo;Analyze & Extract Entities&rdquo; to process the document with the NCRB entity recognition engine.
                </p>
              </div>
            )}

            {/* Extracted Groups */}
            {hasAnalyzed && (
              <div className="space-y-4 max-h-[520px] overflow-y-auto pr-1">
                {/* 1. Persons */}
                {personEntities.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-semibold text-cyan-400">
                      <span className="flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5" />
                        Identified Suspects ({personEntities.length})
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      {personEntities.map((p, idx) => (
                        <div
                          key={idx}
                          className="p-2.5 rounded-lg bg-cyan-950/20 border border-cyan-500/30 flex items-center justify-between text-xs"
                        >
                          <div>
                            <div className="font-bold text-slate-100">{p.text}</div>
                            {p.detail && <div className="text-[11px] text-cyan-300/80 italic">{p.detail}</div>}
                          </div>
                          {p.matchedNodeId && (
                            <div className="text-right">
                              <span className="inline-block px-1.5 py-0.5 rounded text-[10px] font-bold bg-blue-500/20 text-blue-300 uppercase">
                                {p.matchedRole}
                              </span>
                              <span className="font-mono text-[10px] text-amber-400 block font-bold mt-0.5">
                                Risk {p.matchedRisk}/100
                              </span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 2. Vehicles */}
                {vehicleEntities.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-semibold text-rose-400">
                      <span className="flex items-center gap-1.5">
                        <Car className="w-3.5 h-3.5" />
                        Vehicles & Transit Assets ({vehicleEntities.length})
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      {vehicleEntities.map((v, idx) => (
                        <div
                          key={idx}
                          className="p-2.5 rounded-lg bg-rose-950/20 border border-rose-500/30 flex items-center justify-between text-xs"
                        >
                          <span className="font-mono font-bold text-rose-300">{v.text}</span>
                          <span className="text-zinc-400 text-[11px]">{v.detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 3. Locations */}
                {locationEntities.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-semibold text-emerald-400">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5" />
                        Operational Coordinates ({locationEntities.length})
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      {locationEntities.map((loc, idx) => (
                        <div
                          key={idx}
                          className="p-2.5 rounded-lg bg-emerald-950/20 border border-emerald-500/30 flex items-center justify-between text-xs"
                        >
                          <span className="font-bold text-slate-200">{loc.text}</span>
                          <span className="text-zinc-400 text-[11px]">{loc.detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 4. Legal Sections */}
                {legalEntities.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-semibold text-fuchsia-400">
                      <span className="flex items-center gap-1.5">
                        <Scale className="w-3.5 h-3.5" />
                        Invoked Statutory Codes ({legalEntities.length})
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      {legalEntities.map((sec, idx) => (
                        <div
                          key={idx}
                          className="p-2.5 rounded-lg bg-fuchsia-950/20 border border-fuchsia-500/30 flex items-center justify-between text-xs"
                        >
                          <span className="font-bold font-mono text-fuchsia-300">{sec.text}</span>
                          <span className="text-zinc-400 text-[11px]">{sec.detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 5. Accounts & Amounts */}
                {financialEntities.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-semibold text-amber-400">
                      <span className="flex items-center gap-1.5">
                        <CreditCard className="w-3.5 h-3.5" />
                        Financial Instruments & Ledgers ({financialEntities.length})
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      {financialEntities.map((fin, idx) => (
                        <div
                          key={idx}
                          className="p-2.5 rounded-lg bg-amber-950/20 border border-amber-500/30 flex items-center justify-between text-xs"
                        >
                          <span className="font-mono font-bold text-amber-300">{fin.text}</span>
                          <span className="text-zinc-400 text-[11px]">{fin.detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 6. Phones */}
                {phoneEntities.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs font-semibold text-violet-400">
                      <span className="flex items-center gap-1.5">
                        <Phone className="w-3.5 h-3.5" />
                        Intercepted Communication Lines ({phoneEntities.length})
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      {phoneEntities.map((ph, idx) => (
                        <div
                          key={idx}
                          className="p-2.5 rounded-lg bg-violet-950/20 border border-violet-500/30 flex items-center justify-between text-xs"
                        >
                          <span className="font-mono font-bold text-violet-300">{ph.text}</span>
                          <span className="text-zinc-400 text-[11px]">{ph.detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Ingest into Syndicate Graph Button */}
                <div className="pt-3 border-t border-zinc-800 space-y-2">
                  <button
                    onClick={() => {
                      setIngestedSuccess(true);
                      setTimeout(() => setIngestedSuccess(false), 4000);
                    }}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 hover:bg-cyan-500/25 font-bold text-xs transition-all shadow-sm shadow-cyan-500/10"
                  >
                    <CheckCircle className="w-4 h-4" />
                    <span>Cross-Reference & Ingest into Case Graph</span>
                  </button>

                  {ingestedSuccess && (
                    <div className="p-3 rounded-lg bg-emerald-950/60 border border-emerald-500/50 text-emerald-300 text-xs font-semibold flex items-center gap-2 animate-in fade-in">
                      <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                      <span>Entities successfully reconciled with Syndicate Database. 4 cross-network links verified!</span>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
