import { CodingTestCases } from "./codingTestCase";

export class CodingQuestion {
    questionid?: number;
    question: string = "";;
    problem: string = "";;
    inputFormat: string = "";;
    outputFormat: string = "";;
    input: string = "";;
    output: string = "";;
    constraints: string = "";;
    exam: any;
    testCases: CodingTestCases[];

    constructor(
      question: string,
      problem: string,
      inputFormat: string,
      outputFormat: string,
      input: string,
      output: string,
      constraints: string,
      testCases: CodingTestCases[]
    ) {
      this.question = question;
      this.problem = problem;
      this.inputFormat = inputFormat;
      this.outputFormat = outputFormat;
      this.input = input;
      this.output = output;
      this.constraints = constraints;
      this.testCases = testCases;
    }
  }