import {JSDOM} from 'jsdom'
import fs from 'fs'
import { lawnetcomExtractor } from './extractors/lawnet-com.js'
import { lawnetsgExtractor } from './extractors/lawnet-sg.js'


// const test_html = fs.readFileSync('./data/Sembcorp Marine Ltd v PPL Holdings Pte Ltd and another and another appeal.html', 'utf-8')
// const test_html = fs.readFileSync('./data/UQP v UQQ.html', 'utf-8')
const test_html = fs.readFileSync('./data/[2009] SGCA 6.htm', 'utf-8')
// const test_html = fs.readFileSync('./data/00001_[2025] 4 SLR 545.html', 'utf-8')
// const test_html = fs.readFileSync('./data/Public Prosecutor v Vasentha D_O Joseph.html', 'utf-8')
const dom = new JSDOM(test_html)
const mydocument = dom.window.document


console.log(lawnetsgExtractor(mydocument))
