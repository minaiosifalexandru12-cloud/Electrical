/**
 * Schema Export & Import Utility
 * Save/Load electrical schemas as JSON
 * Export to PDF with report
 */

import { Node, Edge } from '@xyflow/react';
import { ComponentData, WireData, ElectricalError } from '../types/electrical';
import { generateI7Report } from './i7ComplianceEngine';

export interface SchemaData {
  version: string;
  name: string;
  createdAt: number;
  updatedAt: number;
  nodes: Node<ComponentData>[];
  edges: Edge<WireData>[];
  metadata: {
    author?: string;
    description?: string;
    location?: string;
  };
}

/**
 * Save schema to JSON file
 */
export const exportSchema = (
  nodes: Node<ComponentData>[],
  edges: Edge<WireData>[],
  name: string = 'Schema Electrica'
) => {
  const schema: SchemaData = {
    version: '1.0.0',
    name,
    createdAt: Date.now(),
    updatedAt: Date.now(),
    nodes,
    edges,
    metadata: {
      author: 'Utilizator',
      description: 'Schema electrică rezidențială',
    },
  };

  const blob = new Blob([JSON.stringify(schema, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${name.replace(/\s+/g, '_').toLowerCase()}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

/**
 * Load schema from JSON file
 */
export const importSchema = (
  file: File
): Promise<SchemaData> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const schema = JSON.parse(e.target?.result as string);
        if (!schema.version || !schema.nodes || !schema.edges) {
          throw new Error('Fișier invalid');
        }
        resolve(schema);
      } catch (err) {
        reject(new Error('Eroare la citirea fișierului'));
      }
    };
    reader.readAsText(file);
  });
};

/**
 * Generate compliance report (Romanian norms I7-2011)
 */
export const generateComplianceReport = (
  nodes: Node<ComponentData>[],
  edges: Edge<WireData>[],
  errors: ElectricalError[]
) => {
  const report = {
    title: 'Raport de Conformitate - Instalație Electrică',
    date: new Date().toLocaleDateString('ro-RO'),
    summary: {
      totalComponents: nodes.length,
      totalWires: edges.length,
      totalErrors: errors.length,
      isCompliant: errors.length === 0,
    },
    components: nodes.map((node) => ({
      id: node.id,
      type: node.data.type,
      label: node.data.label,
      status: node.data.isTripped ? 'TRIPPED' : node.data.isPowered ? 'POWERED' : 'OFF',
    })),
    errors: errors.map((err) => ({
      type: err.type,
      message: err.message,
      severity: err.severity,
      component: err.component,
      solutions: err.solutions || [],
    })),
    recommendations: generateRecommendations(nodes, edges),
  };

  return report;
};

/**
 * Generate recommendations based on installation analysis
 */
const generateRecommendations = (
  nodes: Node<ComponentData>[],
  edges: Edge<WireData>[]
): string[] => {
  const recommendations: string[] = [];

  // Check for RCD protection
  const hasRCD = nodes.some(
    (n) => n.data.type === 'rcbo' || n.data.type === 'rcd' || n.data.type === 'rccb'
  );
  if (!hasRCD) {
    recommendations.push(
      '⚠️ Se recomandă instalarea unui RCD (30mA) pentru protecție la curent de scurgere'
    );
  }

  // Check wire sections
  edges.forEach((edge) => {
    const section = edge.data?.section || 1.5;
    if (section < 1.5) {
      recommendations.push(
        `⚠️ Conductor de ${section}mm² este subdimensionat. Minim 1.5mm² pentru iluminat.`
      );
    }
  });

  // Check for grounding
  const hasGround = nodes.some(
    (n) => n.data.type === 'ground' || n.data.phases?.PE
  );
  if (!hasGround) {
    recommendations.push('⚠️ Instalația nu are împământare. Obligatoriu conform PE 116-94');
  }

  // Check main breaker
  const hasMainBreaker = nodes.some(
    (n) => n.data.type === 'main-switch' || n.data.type === 'mccb'
  );
  if (!hasMainBreaker) {
    recommendations.push('⚠️ Se recomandă un întrerupător principal pentru întreaga instalație');
  }

  return recommendations;
};

/**
 * Print report as PDF (using browser print)
 */
export const printReport = (report: ReturnType<typeof generateComplianceReport>) => {
  const printWindow = window.open('', '_blank');
  if (!printWindow) return;

  const html = `
    <!DOCTYPE html>
    <html lang="ro">
    <head>
      <meta charset="UTF-8">
      <title>${report.title}</title>
      <style>
        body { font-family: Arial, sans-serif; padding: 40px; }
        h1 { color: #1a202c; border-bottom: 2px solid #3b82f6; padding-bottom: 10px; }
        h2 { color: #2d3748; margin-top: 30px; }
        .summary { background: #f7fafc; padding: 20px; border-radius: 8px; margin: 20px 0; }
        .compliant { color: #22c55e; font-weight: bold; }
        .not-compliant { color: #ef4444; font-weight: bold; }
        .error { background: #fef2f2; border-left: 4px solid #ef4444; padding: 10px; margin: 10px 0; }
        .recommendation { background: #fffbeb; border-left: 4px solid #f59e0b; padding: 10px; margin: 10px 0; }
        table { width: 100%; border-collapse: collapse; margin: 20px 0; }
        th, td { border: 1px solid #e2e8f0; padding: 10px; text-align: left; }
        th { background: #f1f5f9; }
        .footer { margin-top: 40px; text-align: center; color: #64748b; font-size: 12px; }
      </style>
    </head>
    <body>
      <h1>${report.title}</h1>
      <p>Data: ${report.date}</p>
      
      <div class="summary">
        <h2>Sumar</h2>
        <p><strong>Componente:</strong> ${report.summary.totalComponents}</p>
        <p><strong>Conductori:</strong> ${report.summary.totalWires}</p>
        <p><strong>Erori:</strong> ${report.summary.totalErrors}</p>
        <p><strong>Conformitate:</strong> 
          <span class="${report.summary.isCompliant ? 'compliant' : 'not-compliant'}">
            ${report.summary.isCompliant ? '✓ CONFORM' : '✗ NECONFORM'}
          </span>
        </p>
      </div>

      <h2>Componente</h2>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Tip</th>
            <th>Etichetă</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${report.components
            .map(
              (c) => `
            <tr>
              <td>${c.id}</td>
              <td>${c.type}</td>
              <td>${c.label}</td>
              <td>${c.status}</td>
            </tr>
          `
            )
            .join('')}
        </tbody>
      </table>

      ${
        report.errors.length > 0
          ? `
        <h2>Erori Detectate</h2>
        ${report.errors
          .map(
            (e) => `
          <div class="error">
            <strong>${e.type}</strong> - ${e.severity}<br/>
            ${e.message}<br/>
            ${e.component ? `<em>Componentă: ${e.component}</em><br/>` : ''}
            ${
              e.solutions && e.solutions.length > 0
                ? `<strong>Soluții:</strong><ul>${e.solutions.map((s) => `<li>${s}</li>`).join('')}</ul>`
                : ''
            }
          </div>
        `
          )
          .join('')}
      `
          : '<p style="color: #22c55e; font-weight: bold;">✓ Nu au fost detectate erori</p>'
      }

      <h2>Recomandări</h2>
      ${
        report.recommendations.length > 0
          ? report.recommendations
              .map((r) => `<div class="recommendation">${r}</div>`)
              .join('')
          : '<p style="color: #22c55e;">✓ Nu sunt necesare recomandări suplimentare</p>'
      }

      <div class="footer">
        <p>Generat automat de Simulator Electric Rezidențial</p>
        <p>Conform I7-2011, PE 116-94, NP 061-2002</p>
        <p>Acest raport este orientativ și nu înlocuiește verificarea unui electrician autorizat ANRE</p>
      </div>
    </body>
    </html>
  `;

  printWindow.document.write(html);
  printWindow.document.close();
  printWindow.print();
};

// ============================================================
// I7-2011 COMPLIANCE REPORT EXPORT
// ============================================================

export function exportI7ComplianceReport(nodes: Node[], edges: Edge[]) {
  const report = generateI7Report(nodes, edges);
  
  const reportText = `
================================================================================
                    RAPORT DE CONFORMITATE I7-2011
================================================================================

Data: ${report.date}
Proiect: ${report.project}

--------------------------------------------------------------------------------
1. EVALUARE RISC (Conform Anexa 6.9 I7-2011)
--------------------------------------------------------------------------------

   Risc R1 (Pierderi de vieți omenești):
   ┌─────────────────────────────────────────────────────────┐
   │ Valoare calculată: ${report.risk.R1.toExponential(3).padEnd(15)} │
   │ Limită acceptabilă: ${report.risk.RT.toExponential(3).padEnd(15)} │
   │ Stare: ${(report.risk.R1 <= report.risk.RT ? '✓ CONFORM' : '✗ NECONFORM').padEnd(15)} │
   └─────────────────────────────────────────────────────────┘

   Risc R4 (Pierderi economice):
   ┌─────────────────────────────────────────────────────────┐
   │ Valoare calculată: ${report.risk.R4.toExponential(3).padEnd(15)} │
   │ Limită acceptabilă: ${report.risk.RT.toExponential(3).padEnd(15)} │
   │ Stare: ${(report.risk.R4 <= report.risk.RT ? '✓ CONFORM' : '✗ NECONFORM').padEnd(15)} │
   └─────────────────────────────────────────────────────────┘

   Contribuții componente:
   • RB (Cădere trăsnet pe structură): ${report.risk.components.RB_pct.toFixed(2)}%
   • RV (Cădere trăsnet pe linii racordate): ${report.risk.components.RV_pct.toFixed(2)}%

--------------------------------------------------------------------------------
2. PRIZĂ DE PĂMÂNT (Conform Anexa 8.2 I7-2011)
--------------------------------------------------------------------------------

   Metodă calcul: ${report.grounding.method}
   Rezistență calculată (Rg): ${report.grounding.Rg.toFixed(3)} Ω
   Rezistență maximă admisă: ${report.grounding.maxAllowed} Ω
   Stare: ${report.grounding.compliant ? '✓ CONFORM (Rg ≤ 1Ω)' : '✗ NECONFORM (Rg > 1Ω)'}

--------------------------------------------------------------------------------
3. VALIDĂRI TEHNICE (Conform I7-2011 Art. 5.2, Cap. 8)
--------------------------------------------------------------------------------

${report.validations.map((v: any) => `   [${v.status}] ${v.rule}${v.details ? '\n            → ' + v.details : ''}`).join('\n\n')}

--------------------------------------------------------------------------------
4. RECOMANDĂRI
--------------------------------------------------------------------------------

${report.recommendations.map((r, i) => `   ${i + 1}. ${r}`).join('\n')}

--------------------------------------------------------------------------------
5. SEMNĂTURI
--------------------------------------------------------------------------------

   Proiectant: _________________________________    Data: _______________

   Verificator: _______________________________    Data: _______________

   Avizat ANRE: _______________________________    Data: _______________

================================================================================
Notă: Acest raport este generat automat și nu înlocuiește verificarea 
      manuală de către un electrician autorizat ANRE.
================================================================================
  `.trim();

  const blob = new Blob([reportText], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Raport_Conformitate_I7_${report.date.replace(/\./g, '-')}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

