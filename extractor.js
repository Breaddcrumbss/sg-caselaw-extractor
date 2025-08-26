import {JSDOM} from 'jsdom'
import fs from 'fs'
import {cleanStrings, getAsList, parseInfoTable} from "./utils.js"



const test_html = fs.readFileSync('./data/Sembcorp Marine Ltd v PPL Holdings Pte Ltd and another and another appeal.html', 'utf-8')
// const test_html = fs.readFileSync('./data/UQP v UQQ.html', 'utf-8')
// const test_html = fs.readFileSync('./data/00001_[2025] 4 SLR 545.html', 'utf-8')
const dom = new JSDOM(test_html)
const mydocument = dom.window.document

export function lawnetsgExtractor(document) {
    const data = {} 
    data.Title = cleanStrings(document.querySelector(".caseTitle").textContent) // string
    data.Citations = getAsList(document.querySelectorAll(".Citation.offhyperlink"))  // list of strings
    
    // retrieves case number, date, court, coram, parties and counsel
    const info_table = parseInfoTable(document.querySelector("#info-table"))

    data.Tags = Array.from(document.querySelectorAll("p.txt-body")).map(
        tag_chain_elem => getAsList(tag_chain_elem.querySelectorAll('span'))
    )


    return {...data, ...info_table}

}

export function lawnetcomExtractor(document) {
    const data = {}
    data.Title = cleanStrings(document.querySelector("h2.title").textContent)
    data.Citations = getAsList(document.querySelectorAll("div.lr_citation_link"))
    
    data.Tags = Array.from(document.querySelector("section#legal-topics").querySelectorAll("div.lr_cw_grp")).map(
        elem => getAsList(elem.querySelectorAll("div.lr_cw"))
    )
    
    data['Case Number'] = cleanStrings(document.querySelector("div.case_number").textContent)
    data['Decision Date'] = cleanStrings(document.querySelector("div.decision_date").textContent)
    data['Tribunal/Court'] = cleanStrings(document.querySelector("div.tribunal_court").textContent)
    
    data.Coram = getAsList(document.querySelector("div.coram").querySelectorAll('span.bullet-separator'))
    data.Parties = getAsList(document.querySelector("div.parties").querySelectorAll('span.bullet-separator'))
    data.Counsel = getAsList(document.querySelector("div.counsel_name").querySelectorAll('span.bullet-separator'))



    return data
}

console.log(lawnetsgExtractor(mydocument))
