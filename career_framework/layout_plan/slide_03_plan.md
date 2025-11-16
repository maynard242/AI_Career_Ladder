
### Slide 3

Objective: Provide a clear visual comparison of the two primary career tracks, helping viewers understand the parallel paths available for career growth.

Layout Composition:
The slide is a flex-col with header (sized to content), main area (grows to fill space), and footer (sized to content). The main area is a grid with two columns in 1fr 1fr ratio. Each column contains a flex-col with a track header (sized to content) and a track details area (grows to fill space). The track details area is itself a flex-col with multiple content sections stacked vertically.

Content Breakdown:

- Block 1:
  - Block Type: Text
  - Placement: Header section
  - Component Schema: "Section Header"
  - Content:
    Title: "Career Track Overview"
    Subtitle: "Individual Contributor vs Management Paths | 6 Technical Role Categories"
  - Creative Brief: Title in text-6xl bold white, subtitle in text-3xl opacity-80. Centered with spacing between.

- Block 2:
  - Block Type: Text
  - Placement: Left column (IC Track)
  - Component Schema: "Career Track Card"
  - Content:
    Track_Name: "Individual Contributor (IC) Track"
    Track_Icon: "Code"
    Track_Color: "Blue"
    Description: "Technical excellence and deep specialization path"
    Focus_Areas: [
      "Technical Leadership & Architecture",
      "Research & Innovation",
      "Deep Domain Expertise",
      "Mentorship & Knowledge Sharing",
      "Cross-organizational Technical Impact"
    ]
    Key_Roles: {
      "L3-L4": "Data Engineer I/II, Data Scientist I/II, ML Engineer I/II",
      "L5": "Senior (Data Engineer/Scientist/ML Engineer/Gen AI Engineer)",
      "L6": "Staff (specialized role category)",
      "L7": "Senior Staff",
      "L8": "Principal",
      "L9-L11": "Distinguished Engineer/Fellow/Researcher"
    }
    Growth_Pattern: "Influence grows through technical depth, innovation, and architectural decisions"
  - Creative Brief: Slate-800 background card with blue accent border on left edge. Track name with code icon in text-4xl. Description in text-2xl. Focus areas as bulleted list with text-xl. Key roles as compact list with level badges in blue. Growth pattern as italicized callout at bottom.

- Block 3:
  - Block Type: Text
  - Placement: Right column (Management Track)
  - Component Schema: "Career Track Card"
  - Content:
    Track_Name: "Management Track"
    Track_Icon: "Users"
    Track_Color: "Green"
    Description: "People leadership and organizational impact path"
    Focus_Areas: [
      "Team Building & Development",
      "Strategic Planning & Execution",
      "Stakeholder Management",
      "Resource Allocation & Budgeting",
      "Organizational Culture & Vision"
    ]
    Key_Roles: {
      "L5-L6": "Tech Lead / Manager",
      "L7": "Senior Manager",
      "L8": "Director",
      "L9": "Senior Director",
      "L10-L11": "VP / SVP"
    }
    Growth_Pattern: "Influence grows through team size, organizational scope, and strategic impact"
  - Creative Brief: Mirror IC track formatting with emerald accent instead of blue. Users icon. Consistent spacing and hierarchy. Green level badges for management roles.

- Block 4:
  - Block Type: Text
  - Placement: Below main grid, full width, in a centered callout area
  - Component Schema: "Key Insight Callout"
  - Content:
    Icon: "ArrowLeftRight"
    Message: "Career paths are flexible and reversible. Transitions between tracks (IC ↔ Management) and between role categories (e.g., Data Scientist → Gen AI Engineer → ML Engineer) are encouraged based on interests and organizational needs."
  - Creative Brief: Prominent callout with purple accent background, white text. Icon with text in text-2xl. Centered horizontally with padding. Emphasizes flexibility.

- Block 4b:
  - Block Type: Text
  - Placement: Below Block 4, full width banner
  - Component Schema: "Role Categories Banner"
  - Content:
    Title: "Six Technical Role Categories"
    Icon: "Layers"
    Categories: "Data Engineer • Data Scientist • ML Engineer • Gen AI Engineer • AI Researcher • MLOps Engineer"
    Note: "Each role has distinct focus areas, skill requirements, and career progression paths detailed in subsequent slides"
  - Creative Brief: Compact banner with slate-700 background. Title in text-2xl bold with layers icon. Categories in text-xl with blue accent. Note in text-base opacity-70. Introduces role taxonomy.

- Block 5:
  - Block Type: Text
  - Placement: Footer
  - Content:
    Slide_Number: "3"
  - Creative Brief: Standard footer styling.
