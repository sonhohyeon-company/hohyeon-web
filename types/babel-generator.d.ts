declare module "@babel/generator" {
  type GeneratorOptions = {
    comments?: boolean;
    compact?: boolean | "auto";
    retainLines?: boolean;
  };

  export default function generate(
    ast: unknown,
    options?: GeneratorOptions,
  ): { code: string };
}
