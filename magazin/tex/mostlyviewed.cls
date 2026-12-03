% mostlyviewed.cls -- Satzklasse des Magazins "Mostly Viewed"
% LuaLaTeX. A4, 12er-Raster, dreispaltiger Grundtext.
\NeedsTeXFormat{LaTeX2e}
\ProvidesClass{mostlyviewed}[2026/12/01 Mostly Viewed Magazin]
\LoadClass[10pt,twoside]{article}

\RequirePackage[a4paper,inner=17mm,outer=15mm,top=21mm,bottom=23mm,
  columnsep=5.5mm,headsep=8mm,footskip=11mm]{geometry}
\RequirePackage{fontspec}
\ifdefined\mvenglish\RequirePackage[english]{babel}\else\RequirePackage[ngerman]{babel}\fi
\RequirePackage[final,protrusion=true,expansion=true]{microtype}
\RequirePackage{xcolor}
\RequirePackage{graphicx}
\RequirePackage{tikz}
\usetikzlibrary{calc,positioning,fadings,shadows.blur,decorations.pathmorphing}
\RequirePackage{multicol}
\RequirePackage{lettrine}
\RequirePackage{fancyhdr}
\RequirePackage{enumitem}
\RequirePackage{ragged2e}
\RequirePackage{setspace}
\RequirePackage{array,tabularx,booktabs}
\RequirePackage[most]{tcolorbox}
\RequirePackage{xurl}
\RequirePackage{seqsplit}
\RequirePackage[hidelinks,pdfusetitle]{hyperref}

% ---------------------------------------------------------------- Farben
\definecolor{mvink}{HTML}{0B0B10}
\definecolor{mvpaper}{HTML}{F4F0E6}
\definecolor{mvgrey}{HTML}{6E6A63}
\definecolor{mvline}{HTML}{CFC8B8}
\definecolor{mvlime}{HTML}{D6FF3C}
\definecolor{mvviolet}{HTML}{6A3DFF}
\definecolor{mvred}{HTML}{FF3D2E}
\definecolor{mvcyan}{HTML}{12C9BD}
\definecolor{mvpink}{HTML}{FF5FA8}
\colorlet{mvrubrik}{mvred}

% ---------------------------------------------------------------- Schrift
\setmainfont{XCharter}[
  Extension=.otf,
  UprightFont=*-Roman, ItalicFont=*-Italic,
  BoldFont=*-Bold, BoldItalicFont=*-BoldItalic,
  Numbers={Proportional,OldStyle}, Ligatures=TeX]
\setsansfont{Inter}[Ligatures=TeX]
\setmonofont{JetBrains Mono}[Scale=0.84]
\newfontfamily\mvdisplay{Inter Display Black}[LetterSpace=-2.6, WordSpace=1.9, Ligatures=TeX]
\newfontfamily\mvdisplaybold{Inter Display ExtraBold}[LetterSpace=-2.0, WordSpace=1.6, Ligatures=TeX]
\newfontfamily\mvdisplaylight{Inter Display Light}[LetterSpace=-1.5, WordSpace=1.4, Ligatures=TeX]
\newfontfamily\mvsemi{Inter SemiBold}[Ligatures=TeX]
\newfontfamily\mvmed{Inter Medium}[Ligatures=TeX]
\newfontfamily\mvserifdisplay{PlayfairDisplay}[
  Extension=.otf, UprightFont=*-Regular, ItalicFont=*-Italic,
  BoldFont=*-Black, BoldItalicFont=*-BlackItalic, LetterSpace=-1.0, WordSpace=1.15]
\newfontfamily\mvmono{JetBrains Mono}[Scale=0.84]
\newfontfamily\mvmonobold{JetBrains Mono ExtraBold}[Scale=0.84]

\newcommand{\mvlabel}[1]{{\mvmono\addfontfeatures{LetterSpace=9}\MakeUppercase{#1}}}

% Grundtext
\renewcommand{\normalsize}{\fontsize{9.4pt}{13.1pt}\selectfont}
\normalsize
\setlength{\parindent}{1.05em}
\setlength{\parskip}{0pt}
\setlength{\columnseprule}{0pt}
\frenchspacing
\clubpenalty=10000 \widowpenalty=10000 \displaywidowpenalty=10000
\emergencystretch=1.4em
\tolerance=1400
\hyphenpenalty=250
\raggedbottom
\setlength{\multicolsep}{0pt}

% ---------------------------------------------------------------- Seitenstil
\newcommand{\mvrubrikname}{}
\ifdefined\mvenglish
\newcommand{\mvissue}{Issue Zero}\newcommand{\mvmonth}{December 2026}
\newcommand{\mvLpick}{Pick of the Month}\newcommand{\mvLihr}{Your verdict}\newcommand{\mvLunser}{Our verdict}
\newcommand{\mvLkunst}{Art}\newcommand{\mvLweg}{Trash}\newcommand{\mvLunent}{Undecided}
\else
\newcommand{\mvissue}{Ausgabe Zero}\newcommand{\mvmonth}{Dezember 2026}
\newcommand{\mvLpick}{Pick des Monats}\newcommand{\mvLihr}{Ihr Urteil}\newcommand{\mvLunser}{Unser Urteil}
\newcommand{\mvLkunst}{Kunst}\newcommand{\mvLweg}{Kann weg}\newcommand{\mvLunent}{Unentschieden}
\fi
\fancypagestyle{mv}{%
  \fancyhf{}%
  \renewcommand{\headrulewidth}{0pt}\renewcommand{\footrulewidth}{0pt}%
  \fancyhead[LE,RO]{{\color{mvrubrik}\rule[0.1ex]{7mm}{2.2pt}}\hspace{2.5mm}%
     {\fontsize{6.6pt}{8pt}\selectfont\color{mvink}\mvlabel{\mvrubrikname}}}%
  \fancyfoot[LE]{{\fontsize{11pt}{11pt}\mvdisplay\selectfont\thepage}\hspace{3mm}%
     {\fontsize{6.2pt}{8pt}\selectfont\color{mvgrey}\mvlabel{Mostly Viewed · \mvissue}}}%
  \fancyfoot[C]{\mvprivatfuss}%
  \fancyfoot[RO]{{\fontsize{6.2pt}{8pt}\selectfont\color{mvgrey}\mvlabel{\mvmonth}}\hspace{3mm}%
     {\fontsize{11pt}{11pt}\mvdisplay\selectfont\thepage}}%
}
\fancypagestyle{mvdark}{%
  \fancyhf{}%
  \renewcommand{\headrulewidth}{0pt}\renewcommand{\footrulewidth}{0pt}%
  \fancyhead[LE,RO]{{\color{mvrubrik}\rule[0.1ex]{7mm}{2.2pt}}\hspace{2.5mm}%
     {\fontsize{6.6pt}{8pt}\selectfont\color{mvpaper}\mvlabel{\mvrubrikname}}}%
  \fancyfoot[LE]{{\color{mvpaper}\fontsize{11pt}{11pt}\mvdisplay\selectfont\thepage}\hspace{3mm}%
     {\fontsize{6.2pt}{8pt}\selectfont\color{mvline}\mvlabel{Mostly Viewed · \mvissue}}}%
  \fancyfoot[C]{\mvprivatfuss}%
  \fancyfoot[RO]{{\fontsize{6.2pt}{8pt}\selectfont\color{mvline}\mvlabel{\mvmonth}}\hspace{3mm}%
     {\color{mvpaper}\fontsize{11pt}{11pt}\mvdisplay\selectfont\thepage}}%
}
\pagestyle{mv}
\pagecolor{mvpaper}\color{mvink}

% Rubrik setzen: \rubrik{Name}{Farbe}
\newcommand{\rubrik}[2]{\renewcommand{\mvrubrikname}{#1}\colorlet{mvrubrik}{#2}}

% Helle / dunkle Seiten
\newcommand{\dunkel}{\clearpage\pagecolor{mvink}\color{mvpaper}\pagestyle{mvdark}}
\newcommand{\hell}{\clearpage\pagecolor{mvpaper}\color{mvink}\pagestyle{mv}}

% ---------------------------------------------------------------- Bausteine
% Vollflaechiges Bild auf der aktuellen Seite (Hintergrund)
\newcommand{\vollbild}[2][]{%
  \begin{tikzpicture}[remember picture,overlay]
    \node[inner sep=0,outer sep=0,anchor=center] at (current page.center)
      {\includegraphics[width=\paperwidth,height=\paperheight,keepaspectratio=false,#1]{#2}};
  \end{tikzpicture}}

% Bild beschnitten auf Rahmen (fuellend): \cropbild{breite}{hoehe}{datei}
\newsavebox{\mvcropbox}
\newcommand{\cropbild}[4][center]{%
  \sbox{\mvcropbox}{\includegraphics[width=#2]{#4}}%
  \ifdim\ht\mvcropbox<\dimexpr#3\relax\sbox{\mvcropbox}{\includegraphics[height=#3]{#4}}\fi
  \begin{tikzpicture}
    \clip (0,0) rectangle (#2,#3);
    \node[inner sep=0,anchor=#1] at ($(0,0)!0.5!(#2,#3)$) {\usebox{\mvcropbox}};
    \path (0,0) rectangle (#2,#3);
  \end{tikzpicture}}

% Aufmacherseite: \aufmacher[textfarbe]{bild}{kicker}{titel}{vorspann}{autorzeile}
% Titel unten links ueber Verlauf
\newcommand{\aufmacher}[6][mvpaper]{%
  \clearpage\thispagestyle{empty}%
  \begin{tikzpicture}[remember picture,overlay]
    \node[inner sep=0,anchor=center] at (current page.center)
      {\includegraphics[width=\paperwidth,height=\paperheight,keepaspectratio=false]{#2}};
    \shade[bottom color=mvink,top color=mvink,opacity=0.0] (current page.south west) rectangle (current page.north east);
    \fill[mvink,path fading=north,opacity=0.94] (current page.south west) rectangle ($(current page.south east)+(0,165mm)$);
    \node[anchor=north west,inner sep=0] at ($(current page.north west)+(15mm,-14mm)$)
      {\color{mvrubrik}\rule[0.1ex]{7mm}{2.2pt}\hspace{2.5mm}{\fontsize{6.6pt}{8pt}\selectfont\color{#1}\mvlabel{\mvrubrikname}}};
    \node[anchor=south west,inner sep=0] at ($(current page.south west)+(15mm,17mm)$) {%
      \begin{minipage}{178mm}\raggedright\setlength{\parindent}{0pt}%
      {\fontsize{8pt}{10pt}\selectfont\color{mvrubrik}\mvlabel{#3}}\par\vspace{4mm}%
      {\color{#1}\fontsize{58pt}{53pt}\mvdisplay\selectfont #4\par}\vspace{6mm}%
      \begin{minipage}{118mm}\raggedright\color{#1}\fontsize{13pt}{17.5pt}\mvserifdisplay\selectfont\itshape #5\par\end{minipage}\par\vspace{5mm}%
      {\fontsize{6.8pt}{9pt}\selectfont\color{#1}\mvlabel{#6}}%
      \end{minipage}};
    \mvaufmacherextra\gdef\mvaufmacherextra{}
  \end{tikzpicture}%
  \null\clearpage}

% Kopf fuer kleinere Stuecke: \kopf{kicker}{titel}{vorspann}
\newcommand{\kopf}[3]{%
  \noindent{\fontsize{7.2pt}{9pt}\selectfont\color{mvrubrik}\mvlabel{#1}}\par\vspace{3.5mm}%
  {\noindent\raggedright\fontsize{38pt}{36pt}\mvdisplay\selectfont #2\par}\vspace{4.5mm}%
  \if\relax\detokenize{#3}\relax\else
  \noindent\begin{minipage}{0.72\textwidth}\raggedright\fontsize{12.5pt}{17pt}\mvserifdisplay\selectfont\itshape #3\par\end{minipage}\par\fi
  \vspace{7mm}}

% Vorspann im Text
\newcommand{\vorspann}[1]{{\noindent\fontsize{11.5pt}{15.5pt}\mvsemi\selectfont #1\par}\vspace{3.5mm}}

% Initial
\renewcommand{\LettrineFontHook}{\mvdisplay\color{mvrubrik}}
\setcounter{DefaultLines}{4}
\renewcommand{\DefaultLoversize}{0.08}
\renewcommand{\DefaultLraise}{0}
\setlength{\DefaultFindent}{1.2mm}
\setlength{\DefaultNindent}{0pt}
\newcommand{\initial}[2]{\lettrine{#1}{\mvlabel{#2}}}

% Zwischentitel (mit Haken fuer seitenbreite Bilder: \bildbei{n}{datei}{hoehe}{unterschrift})
\newcounter{mvzw}
\newcommand{\bildbei}[4]{\expandafter\gdef\csname mvbild@#1\endcsname{%
  \begin{figure*}[t]\noindent\cropbild{\textwidth}{#3}{#2}\par\bildunterschrift{#4}\vspace{1mm}\end{figure*}}}
\newcommand{\zwischenreset}{\setcounter{mvzw}{0}}
\newcommand{\zwischen}[1]{\par\stepcounter{mvzw}%
  \ifcsname mvbild@\arabic{mvzw}\endcsname\csname mvbild@\arabic{mvzw}\endcsname
    \global\expandafter\let\csname mvbild@\arabic{mvzw}\endcsname\undefined\fi
  \vspace{5.2mm plus 1mm minus .5mm}%
  \vskip 0pt plus 22mm\penalty-150\vskip 0pt plus -22mm
  {\noindent\raggedright\fontsize{12.2pt}{13.6pt}\mvdisplaybold\selectfont #1\par}%
  \nopagebreak\vspace{1.9mm}\nopagebreak\noindent\ignorespaces}

% Zitat (in Spalte)
\newcommand{\zitatde}[3][]{\par\vspace{5mm plus 1mm}%
  \noindent\begin{minipage}{\linewidth}%
  {\color{mvrubrik}\rule{\linewidth}{2.2pt}}\par\vspace{2.2mm}%
  {\raggedright\fontsize{16pt}{18.6pt}\mvserifdisplay\selectfont\itshape #2\par}%
  \vspace{1.8mm}{\raggedright\fontsize{8.6pt}{11.4pt}\sffamily\selectfont Auf Deutsch: #3\par}%
  \if\relax\detokenize{#1}\relax\else\vspace{2mm}{\fontsize{6.4pt}{8.4pt}\selectfont\color{mvgrey}\mvlabel{#1}\par}\fi
  \end{minipage}\par
  \vspace{5mm plus 1mm}\noindent\ignorespaces}
\newcommand{\zitat}[2][]{\par\vspace{5mm plus 1mm}%
  \noindent\begin{minipage}{\linewidth}%
  {\color{mvrubrik}\rule{\linewidth}{2.2pt}}\par\vspace{2.2mm}%
  {\raggedright\fontsize{16pt}{18.6pt}\mvserifdisplay\selectfont\itshape #2\par}%
  \if\relax\detokenize{#1}\relax\else\vspace{2mm}{\fontsize{6.4pt}{8.4pt}\selectfont\color{mvgrey}\mvlabel{#1}\par}\fi
  \end{minipage}\par
  \vspace{5mm plus 1mm}\noindent\ignorespaces}

% Grosses Zitat ueber volle Breite
\newcommand{\grosszitat}[2][]{\par\vspace{6mm}%
  {\noindent\raggedright\fontsize{27pt}{29pt}\mvserifdisplay\selectfont\itshape #2\par}%
  \if\relax\detokenize{#1}\relax\else\vspace{3mm}{\noindent\fontsize{6.6pt}{8.4pt}\selectfont\color{mvgrey}\mvlabel{#1}\par}\fi
  \vspace{6mm}}

% Bild in Spalte mit Bildunterschrift
\newcommand{\bildunterschrift}[1]{\vspace{1.6mm}{\noindent\raggedright\fontsize{6.9pt}{9.2pt}\mvmed\selectfont\color{mvgrey}#1\par}}
\newcommand{\bild}[2]{\par\vspace{3mm}\noindent\includegraphics[width=\linewidth]{#1}\par\bildunterschrift{#2}\vspace{4mm}}

% Kasten
\newtcolorbox{kasten}[2][]{enhanced,colback=mvink,colframe=mvink,coltext=mvpaper,
  boxrule=0pt,arc=0pt,left=4mm,right=4mm,top=4mm,bottom=4mm,
  before skip=5mm,after skip=5mm,
  fontupper=\fontsize{8.2pt}{11.6pt}\sffamily\selectfont,
  title={\fontsize{6.6pt}{8pt}\selectfont\color{mvrubrik}\mvlabel{#2}},
  coltitle=mvpaper,colbacktitle=mvink,toptitle=4mm,bottomtitle=0mm,
  before upper={\setlength{\parindent}{0pt}\setlength{\parskip}{1.6mm}\raggedright},#1}
\newtcolorbox{hellkasten}[2][]{enhanced,colback=white,colframe=mvink,coltext=mvink,
  boxrule=0pt,toprule=2.2pt,arc=0pt,left=3.5mm,right=3.5mm,top=3.5mm,bottom=3.5mm,
  before skip=5mm,after skip=5mm,
  fontupper=\fontsize{8.2pt}{11.6pt}\sffamily\selectfont,
  title={\fontsize{6.6pt}{8pt}\selectfont\color{mvink}\mvlabel{#2}},
  coltitle=mvink,colbacktitle=white,toptitle=3.5mm,bottomtitle=0mm,
  before upper={\setlength{\parindent}{0pt}\setlength{\parskip}{1.6mm}\raggedright},#1}

% Marker (Textmarker-Effekt)
\newcommand{\marker}[2][mvlime]{\begingroup\setlength{\fboxsep}{1.2pt}\colorbox{#1}{\color{mvink}\strut #2}\endgroup}

% Urteilsstempel
\newcommand{\urteil}[2][mvlime]{%
  \tikz[baseline=(s.base)]\node[s/.style={},draw=#1,line width=1.4pt,rotate=-4,inner xsep=2.6mm,inner ysep=1.6mm,
    text=#1,font=\fontsize{11pt}{11pt}\mvdisplay\selectfont] (s) {\MakeUppercase{#2}};}

% Autorenzeile / Schlusszeichen
\newcommand{\schluss}{\ifhmode\unskip\nobreak\hspace{1.5mm}{\color{mvrubrik}\rule{2.1mm}{2.1mm}}\fi}
\newcommand{\quelle}[1]{{\fontsize{6.4pt}{8.6pt}\selectfont\color{mvgrey}\mvmono #1}}


% ================================================================ Rubrikenbausteine
\RequirePackage{etoolbox}
\definecolor{mvviolethell}{HTML}{A58CFF}
\colorlet{mvmeta}{mvgrey}
\newcommand{\mvmetazeile}[1]{{\fontsize{6.3pt}{8.6pt}\selectfont\color{mvmeta}\mvlabel{#1}\par}}

% --- Ist das Kunst?  \werk{Nr}{Titel}{Meta}{Text}{Urteil}{Begruendung}
\newcommand{\mvurteilfarbe}[1]{\colorlet{mvurt}{mvviolethell}%
  \ifstrequal{#1}{Kunst}{\colorlet{mvurt}{mvlime}}{}\ifstrequal{#1}{Art}{\colorlet{mvurt}{mvlime}}{}%
  \ifstrequal{#1}{Kann weg}{\colorlet{mvurt}{mvred}}{}\ifstrequal{#1}{Trash}{\colorlet{mvurt}{mvred}}{}}
\newcommand{\mvkreuz}{\tikz[baseline=0.1ex]\draw[mvline,line width=0.6pt] (0,0) rectangle (2.2mm,2.2mm);}
\newcommand{\werk}[6]{%
  \mvurteilfarbe{#5}%
  \par\noindent\begin{minipage}{\linewidth}\setlength{\parindent}{0pt}%
  {\color{mvurt}\rule{\linewidth}{1.6pt}}\par\vspace{2.6mm}%
  \begin{minipage}[t]{15mm}\vspace{0pt}{\fontsize{27pt}{27pt}\mvdisplay\selectfont\color{mvurt}#1}\end{minipage}%
  \begin{minipage}[t]{\dimexpr\linewidth-15mm\relax}\vspace{0pt}\raggedright
    {\fontsize{15.5pt}{16.4pt}\mvdisplaybold\selectfont #2\par}\vspace{1.4mm}%
    \mvmetazeile{#3}\end{minipage}\par\vspace{3mm}%
  \ifcsname mvwb@#1\endcsname\csname mvwb@#1\endcsname\fi
  \end{minipage}\par\nopagebreak
  {\setlength{\parindent}{0pt}\fontsize{9.1pt}{12.7pt}\selectfont\setlength{\parskip}{1.2mm}\widowpenalty=10000\clubpenalty=10000 #4\par}\nopagebreak\vspace{2.6mm}%
  \ifcsname mvwn@#1\endcsname\csname mvwn@#1\endcsname\fi
  \noindent\begin{minipage}{\linewidth}\setlength{\parindent}{0pt}%
  \ifcsname mvwq@#1\endcsname\csname mvwq@#1\endcsname\fi
  {\fontsize{6.3pt}{8.6pt}\selectfont\color{mvline}\mvlabel{\mvLihr}\hspace{2.5mm}\mvkreuz\hspace{1.2mm}\mvlabel{\mvLkunst}\hspace{3mm}\mvkreuz\hspace{1.2mm}\mvlabel{\mvLweg}\hspace{3mm}\mvkreuz\hspace{1.2mm}\mvlabel{\mvLunent}\par}\vspace{3.2mm}%
  {\fontsize{6.3pt}{8.6pt}\selectfont\color{mvurt}\mvlabel{\mvLunser}\par}\vspace{1.6mm}%
  \begin{minipage}[c]{38mm}\raggedright\tikz[baseline=(s.base)]\node[draw=mvurt,line width=1.3pt,rotate=-3,inner xsep=2.4mm,inner ysep=1.7mm,
    text=mvurt,font=\fontsize{9.6pt}{9.6pt}\mvdisplay\selectfont] (s) {\MakeUppercase{#5}};\end{minipage}%
  \begin{minipage}[c]{\dimexpr\linewidth-38mm\relax}\raggedright\fontsize{10.4pt}{12.6pt}\mvserifdisplay\selectfont\itshape #6\par\end{minipage}%
  \end{minipage}\par\vspace{8.5mm plus 2mm minus 1mm}}

% --- Preprint
\newcommand{\paper}[5]{%
  \par\noindent\begin{minipage}{\linewidth}\setlength{\parindent}{0pt}\raggedright
  {\color{mvrubrik}\rule{\linewidth}{1.6pt}}\par\vspace{2.2mm}%
  {\fontsize{13pt}{14pt}\mvdisplaybold\selectfont #1\par}\vspace{1.3mm}%
  {\fontsize{8.3pt}{10.4pt}\mvserifdisplay\selectfont\itshape #2\par}\vspace{1.3mm}%
  \mvmetazeile{#3}\vspace{0.3mm}\mvmetazeile{#4}\end{minipage}\par\vspace{2.2mm}%
  {\noindent\fontsize{8.9pt}{12.4pt}\selectfont #5\par}\vspace{6.5mm plus 2mm minus 1mm}}
\newcommand{\paperpick}[5]{%
  \par\endgroup\vspace{6mm}\noindent\begin{tcolorbox}[enhanced,colback=mvink,colframe=mvink,coltext=mvpaper,boxrule=0pt,arc=0pt,
    left=7mm,right=7mm,top=7mm,bottom=7mm,before skip=0mm,after skip=7mm]
  \setlength{\parindent}{0pt}\raggedright
  {\fontsize{6.6pt}{8pt}\selectfont\color{mvrubrik}\mvlabel{\mvLpick}}\par\vspace{3mm}%
  {\fontsize{30pt}{30pt}\mvdisplay\selectfont #1\par}\vspace{3mm}%
  {\fontsize{10.5pt}{13pt}\mvserifdisplay\selectfont\itshape #2\par}\vspace{2mm}%
  {\colorlet{mvmeta}{mvline}\mvmetazeile{#3 · #4}}\vspace{4mm}%
  \begin{multicols}{2}\justifying\fontsize{9.4pt}{13.1pt}\selectfont #5\end{multicols}
  \end{tcolorbox}\ifdefined\mvenglish\par\ifdim\dimexpr\pagegoal-\pagetotal\relax<48mm\clearpage\fi\fi\begin{multicols}{3}}

% --- Repo-Schau
\newcommand{\repo}[4]{%
  \par\noindent\begin{minipage}{\linewidth}\setlength{\parindent}{0pt}\raggedright
  {\color{mvrubrik}\rule{\linewidth}{1.6pt}}\par\vspace{2.2mm}%
  {\fontsize{9.6pt}{11.4pt}\mvmonobold\selectfont #1\par}\vspace{1.5mm}%
  {\fontsize{12.4pt}{13.6pt}\mvdisplaybold\selectfont #2\par}\vspace{1.3mm}%
  \mvmetazeile{#3}\end{minipage}\par\vspace{2.2mm}%
  {\noindent\fontsize{8.9pt}{12.4pt}\selectfont #4\par}\vspace{6.5mm plus 2mm minus 1mm}}
\newcommand{\repopick}[4]{%
  \par\endgroup\vspace{6mm}\noindent\begin{tcolorbox}[enhanced,colback=mvink,colframe=mvink,coltext=mvpaper,boxrule=0pt,arc=0pt,
    left=7mm,right=7mm,top=7mm,bottom=7mm,before skip=0mm,after skip=7mm]
  \setlength{\parindent}{0pt}\raggedright
  {\fontsize{6.6pt}{8pt}\selectfont\color{mvrubrik}\mvlabel{\mvLpick}}\par\vspace{3mm}%
  {\fontsize{15pt}{17pt}\mvmonobold\selectfont\color{mvrubrik}#1\par}\vspace{2.5mm}%
  {\fontsize{26pt}{26.5pt}\mvdisplay\selectfont #2\par}\vspace{2.5mm}%
  {\colorlet{mvmeta}{mvline}\mvmetazeile{#3}}\vspace{4mm}%
  \begin{multicols}{2}\justifying\fontsize{9.4pt}{13.1pt}\selectfont #4\end{multicols}
  \end{tcolorbox}\ifdefined\mvenglish\par\ifdim\dimexpr\pagegoal-\pagetotal\relax<48mm\clearpage\fi\fi\begin{multicols}{3}}

% --- Kalender
\newcommand{\mvstatus}[1]{\ifstrequal{#1}{b}{\tikz[baseline=-0.1ex]\fill[mvrubrik] (0,0) rectangle (1.9mm,1.9mm);}%
  {\tikz[baseline=-0.1ex]\draw[mvgrey,line width=0.7pt] (0.35pt,0.35pt) rectangle (1.9mm,1.9mm);}}
\newcommand{\monat}[1]{\par\penalty-300\vspace{4mm plus 1mm}\vskip 0pt plus 30mm\penalty-200\vskip 0pt plus -30mm\noindent\begin{minipage}{\linewidth}%
  {\fontsize{25pt}{25pt}\mvdisplay\selectfont #1\par}\vspace{1.4mm}{\color{mvink}\rule{\linewidth}{2.2pt}}\end{minipage}\par\nopagebreak\vspace{2.6mm}\nopagebreak}
\newcommand{\termin}[6]{%
  \par\noindent\begin{minipage}{\linewidth}\setlength{\parindent}{0pt}%
  \begin{minipage}[t]{21mm}\vspace{0pt}\raggedright{\fontsize{7.8pt}{9.8pt}\mvmonobold\selectfont #1\par}\end{minipage}\hfill
  \begin{minipage}[t]{\dimexpr\linewidth-23mm\relax}\vspace{0pt}\raggedright
    {\fontsize{9.8pt}{11.4pt}\mvsemi\selectfont #2\hspace{1.6mm}\mvstatus{#6}\par}\vspace{0.7mm}%
    \mvmetazeile{#3 · #4}\vspace{0.9mm}%
    {\fontsize{8.2pt}{10.9pt}\selectfont #5\par}\end{minipage}%
  \end{minipage}\par\vspace{1.9mm}{\color{mvline}\noindent\rule{\linewidth}{0.4pt}}\par\vspace{1.9mm plus .5mm}}
\newcommand{\pflicht}[4]{%
  \par\noindent\begin{minipage}{\linewidth}\setlength{\parindent}{0pt}\raggedright
  {\color{mvrubrik}\rule{\linewidth}{1.6pt}}\par\vspace{2.4mm}%
  \begin{minipage}[t]{13mm}\vspace{0pt}{\fontsize{26pt}{26pt}\mvdisplay\selectfont\color{mvrubrik}#1}\end{minipage}%
  \begin{minipage}[t]{\dimexpr\linewidth-13mm\relax}\vspace{0pt}\raggedright
    {\fontsize{14pt}{15pt}\mvdisplaybold\selectfont #2\par}\vspace{1.2mm}\mvmetazeile{#3}\end{minipage}\par\vspace{2.4mm}%
  {\fontsize{8.9pt}{12.4pt}\selectfont #4\par}\end{minipage}\par\vspace{6.5mm plus 1.5mm}}
\newcommand{\laeuft}[5]{%
  \par\noindent\begin{minipage}{\linewidth}\setlength{\parindent}{0pt}\raggedright
  {\fontsize{9.8pt}{11.4pt}\mvsemi\selectfont #1\hspace{1.6mm}\mvstatus{#5}\par}\vspace{0.7mm}%
  \mvmetazeile{#2 · #3}\vspace{0.9mm}{\fontsize{8.2pt}{10.9pt}\selectfont #4\par}%
  \end{minipage}\par\vspace{1.9mm}{\color{mvline}\noindent\rule{\linewidth}{0.4pt}}\par\vspace{1.9mm plus .5mm}}


% --- Zahlen des Monats
\newcommand{\zahl}[3]{\begin{minipage}[t][84mm][t]{0.46\textwidth}\setlength{\parindent}{0pt}\raggedright
  {\color{mvrubrik}\rule{\linewidth}{1.6pt}}\par\vspace{3mm}%
  {\fontsize{46pt}{46pt}\mvdisplay\selectfont\color{mvlime}#1\par}\vspace{4.5mm}%
  {\fontsize{14.5pt}{19pt}\mvserifdisplay\itshape\selectfont #2\par}\vspace{3mm}%
  {\colorlet{mvmeta}{mvline}\mvmetazeile{#3}}\end{minipage}}

\newcommand{\servicevorspann}{\begingroup\setcounter{DefaultLines}{3}\fontsize{11.4pt}{15.8pt}\selectfont\rightskip=58mm\relax}


% Bild, das den Rest der Seite fuellt: \restbild[maxhoehe]{datei}{unterschrift}
\newcommand{\restbild}[3][400mm]{\par\vspace{5mm}\dimen0=\dimexpr\pagegoal-\pagetotal-24mm\relax
  \ifdim\dimen0>\dimexpr#1\relax\dimen0=\dimexpr#1\relax\fi
  \ifdim\dimen0>45mm\edef\mvresth{\the\dimen0}\noindent\cropbild{\textwidth}{\mvresth}{#2}\par\bildunterschrift{#3}\fi}

% Kasten ueber volle Breite mit nebeneinander stehenden Punkten
\newenvironment{breitkasten}[1]{\par\vspace{6mm}\noindent\begin{tcolorbox}[enhanced,colback=mvink,colframe=mvink,coltext=mvpaper,boxrule=0pt,arc=0pt,
  left=6mm,right=6mm,top=5.5mm,bottom=6mm,before skip=0mm,after skip=0mm,fontupper=\fontsize{8.2pt}{11.6pt}\sffamily\selectfont]
  \setlength{\parindent}{0pt}{\fontsize{6.6pt}{8pt}\selectfont\color{mvrubrik}\mvlabel{#1}}\par\vspace{3.5mm}}{\end{tcolorbox}\par}
\newenvironment{hellbreitkasten}[1]{\par\vspace{6mm}\noindent\begin{tcolorbox}[enhanced,colback=white,colframe=mvink,coltext=mvink,boxrule=0pt,toprule=2.2pt,arc=0pt,
  left=6mm,right=6mm,top=5.5mm,bottom=6mm,before skip=0mm,after skip=0mm,fontupper=\fontsize{8.2pt}{11.6pt}\sffamily\selectfont]
  \setlength{\parindent}{0pt}{\fontsize{6.6pt}{8pt}\selectfont\color{mvink}\mvlabel{#1}}\par\vspace{3.5mm}}{\end{tcolorbox}\par}
\newcommand{\kspalte}[2]{\begin{minipage}[t]{#1}\raggedright #2\end{minipage}}


% Dreispaltiger Fliesstext
\newenvironment{fliess}[1][3]{\begin{multicols}{#1}}{\end{multicols}}

\setlist{leftmargin=1.2em,itemsep=0.5mm,topsep=1mm,parsep=0pt}
\urlstyle{same}
% ---------------------------------------------------------------- Haken fuer Sonderausgaben
\providecommand{\mvaufmacherextra}{}
\providecommand{\mvprivatfuss}{}
\providecommand{\mvcoverextra}{}
\providecommand{\mvrueckkanal}{}
\providecommand{\mvgespraechvor}{}
\providecommand{\mvnachweise}{}
\ifdefined\mvenglish
\providecommand{\mvillustrationshinweis}{They show no real artworks, people or places.}
\providecommand{\mvbildzusatz}{We do not show the artworks under discussion; every image is an illustration of our own.}
\providecommand{\mvtitelschluss}{\restbild[0.667\textwidth]{klappe.jpg}{In Philip K. Dick’s novel, anyone who cannot afford a real animal keeps an electric one. What goes on inside stays hidden, even with the hatch open.}}
\providecommand{\mvherausgeber}{Dr. Michael Kröhn\\ Jahnstraße 37, 63743 Aschaffenburg, Germany\\ Email: dozent26007@th-ab.de\\ Information pursuant to § 5 DDG; responsible for content under § 18 (2) MStV: Dr. Michael Kröhn, address as above.}
\fi
\providecommand{\mvillustrationshinweis}{Sie zeigen keine realen Kunstwerke, Personen oder Orte.}
\providecommand{\mvbildzusatz}{Die besprochenen Kunstwerke selbst zeigen wir nicht; alle Bilder sind eigene Illustrationen.}
\providecommand{\mvtitelschluss}{\restbild[0.667\textwidth]{klappe.jpg}{Bei Philip K. Dick hält, wer sich kein echtes Tier leisten kann, ein elektrisches. Was im Inneren vorgeht, sieht man auch mit offener Klappe nicht.}}
\providecommand{\mvherausgeber}{Dr. Michael Kröhn\\ Jahnstraße 37, 63743 Aschaffenburg, Deutschland\\ E-Mail: dozent26007@th-ab.de\\ Angaben gemäß § 5 DDG; verantwortlich für den Inhalt nach § 18 Abs. 2 MStV: Dr. Michael Kröhn, Anschrift wie oben.}
\newcommand{\werkbildfuer}[4][52mm]{\expandafter\gdef\csname mvwb@#2\endcsname{%
  \noindent\cropbild{\linewidth}{#1}{#3}\par\vspace{1.2mm}%
  {\noindent\raggedright\fontsize{5.6pt}{7.4pt}\mvmed\selectfont\color{mvline}#4\par}\vspace{3mm}}}
% --- Unbeschnittene Abbildung vor (\werkbildvor) oder nach dem Text (\werkbildnach): {Nr}{Bildinhalt}{Nachweis}
\newcommand{\mvwerkbildblock}[2]{\noindent\begin{minipage}{\linewidth}\setlength{\parindent}{0pt}#1\par\vspace{1.2mm}%
  {\raggedright\fontsize{5.6pt}{7.4pt}\mvmed\selectfont\color{mvline}#2\par}\end{minipage}\par\vspace{3mm}}
\newcommand{\werkbildvor}[3]{\expandafter\gdef\csname mvwb@#1\endcsname{\mvwerkbildblock{#2}{#3}}}
\newcommand{\werkbildnach}[3]{\expandafter\gdef\csname mvwn@#1\endcsname{\mvwerkbildblock{#2}{#3}\nopagebreak}}
% --- QR-Verweis unter einem Fall: \werklinkfuer{Nr}{URL}{Zeile 1}{Zeile 2}
\RequirePackage{qrcode}
\newcommand{\werklinkfuer}[4]{\expandafter\gdef\csname mvwq@#1\endcsname{%
  \noindent\begin{minipage}[c]{17mm}\setlength{\fboxsep}{1.1mm}\colorbox{mvpaper}{\color{black}\qrcode[height=14.8mm]{#2}}\end{minipage}\hspace{3mm}%
  \begin{minipage}[c]{\dimexpr\linewidth-20mm\relax}\raggedright
    {\fontsize{6.3pt}{8.6pt}\selectfont\color{mvlime}\mvlabel{#3}\par}\vspace{1mm}%
    {\fontsize{7.6pt}{10pt}\mvmed\selectfont\color{mvline}\href{#2}{#4}\par}\end{minipage}\par\vspace{3.4mm}}}
\input{werkbilder.tex}
\ifdefined\mvprivatmodus\input{../privat/overlay.tex}\fi
\endinput
