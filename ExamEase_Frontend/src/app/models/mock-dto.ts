import { CodingQuestion } from "./codingQuestion";

export class MockDTO {
    code: string = ""
    language: string = ""
    codingQuestion: CodingQuestion | null = null;

  constructor(code: string, language: string, codingQuestion: CodingQuestion | null) {
    this.code = code;
    this.language = language;
    this.codingQuestion = codingQuestion;
  }
}