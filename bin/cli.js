#!/usr/bin/env node

const { program } = require('commander');
const { generateSankey } = require('../index');
const path = require('path');

program
  .name('sankey-commits')
  .description('Visualize git contributions as a Sankey Diagram')
  .version('1.0.0');

program
  .command('generate')
  .description('Generate the Sankey Diagram')
  .option('-p, --path <paths...>', 'Paths to git repositories', ['.'])
  .option('-o, --output <filename>', 'Output filename', 'sankey.html')
  .option('-a, --author <name>', 'Filter by author name')
  .option('-s, --since <date>', 'Filter commits since date')
  .action(async (options) => {
    try {
      console.log('Generating Sankey Diagram...');
      const outputFile = await generateSankey(options);
      console.log(`Success! Diagram saved to: ${path.resolve(outputFile)}`);
    } catch (error) {
      console.error('Error generating diagram:', error.message);
      process.exit(1);
    }
  });

program.parse();
