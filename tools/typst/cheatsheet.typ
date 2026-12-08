// Cheatsheet: content/<lang>/cheatsheet.md as on the web page /cheatsheet/ (A4, two columns).
// data.title = first H1 of the document, data.body = the rest as Markdown, data.status = review status.
#import "common.typ": *
#let data = json("data.json")
#let status-label = (draft: "Entwurf", reviewed: "geprüft", verified: "verifiziert")
#show: setup(margin: 12mm, size: 8.5pt)

#set par(spacing: 0.75em)
#set list(spacing: 0.55em, indent: 0.4em)
#show heading: set block(above: 1.1em, below: 0.6em, sticky: true)
#show heading: set text(size: 10pt)
#show heading.where(level: 1): set text(size: 11pt)
#show heading.where(level: 2): it => block(width: 100%, stroke: (bottom: 0.5pt + luma(120)), inset: (bottom: 2pt), it)
#show table: set text(size: 7.5pt)
#show table: set par(justify: false)
#show table.cell.where(y: 0): set text(weight: "bold")
#show raw.where(block: true): set text(size: 7pt)

#text(size: 15pt, weight: "bold")[#data.title]
#if data.status in status-label [
  #h(1fr) #text(size: 8pt, fill: luma(90))[Stand: #status-label.at(data.status)]
]
#v(1mm)
#columns(2, gutter: 7mm)[
  #md(data.body)
]
