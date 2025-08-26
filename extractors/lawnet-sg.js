import {cleanStrings, getAsList, parseInfoTable} from "../utils/utils.js"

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