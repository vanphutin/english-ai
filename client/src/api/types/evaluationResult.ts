export interface EvaluationResult {
  score: number;
  perfect_version: string;
  grammar_and_pos_corrections?: string;
  mistakes_explanation?: string;
  structure_grammar?: string;
}
