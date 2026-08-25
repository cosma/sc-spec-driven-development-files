#!/bin/bash
# Creates a new feature spec with templated structure

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Check if feature name is provided
if [ -z "$1" ]; then
  echo -e "${RED}Error: Feature name required${NC}"
  echo "Usage: ./scripts/new-feature-spec.sh <feature-name>"
  echo "Example: ./scripts/new-feature-spec.sh user-authentication"
  exit 1
fi

FEATURE_NAME="$1"
TODAY=$(date +%Y-%m-%d)
BRANCH_NAME="feature/${TODAY}-${FEATURE_NAME}"
SPEC_DIR="specs/${TODAY}-${FEATURE_NAME}"
TEMPLATE_DIR=".claude/templates/feature-spec"

# Validate template directory exists
if [ ! -d "$TEMPLATE_DIR" ]; then
  echo -e "${RED}Error: Template directory not found at $TEMPLATE_DIR${NC}"
  exit 1
fi

echo -e "${BLUE}Creating feature spec: $FEATURE_NAME${NC}"
echo ""

# Check if spec directory already exists
if [ -d "$SPEC_DIR" ]; then
  echo -e "${RED}Error: Spec directory already exists at $SPEC_DIR${NC}"
  exit 1
fi

# Create spec directory
mkdir -p "$SPEC_DIR"
echo -e "${GREEN}✓${NC} Created directory: $SPEC_DIR"

# Copy templates
cp "$TEMPLATE_DIR/requirements.md.template" "$SPEC_DIR/requirements.md"
cp "$TEMPLATE_DIR/plan.md.template" "$SPEC_DIR/plan.md"
cp "$TEMPLATE_DIR/validation.md.template" "$SPEC_DIR/validation.md"

echo -e "${GREEN}✓${NC} Created documentation files:"
echo "  - $SPEC_DIR/requirements.md"
echo "  - $SPEC_DIR/plan.md"
echo "  - $SPEC_DIR/validation.md"

# Create branch
git checkout -b "$BRANCH_NAME"
echo -e "${GREEN}✓${NC} Created git branch: $BRANCH_NAME"

# Stage the spec directory
git add "$SPEC_DIR"
echo -e "${GREEN}✓${NC} Staged spec directory for commit"

echo ""
echo -e "${BLUE}Next steps:${NC}"
echo "1. Edit the three spec files in $SPEC_DIR/"
echo "2. Reference specs/mission.md and specs/tech-stack.md"
echo "3. Ask Claude Code to review and refine the specs"
echo "4. Commit and open a PR when ready"
echo ""
echo "Files to edit:"
echo "  $SPEC_DIR/requirements.md"
echo "  $SPEC_DIR/plan.md"
echo "  $SPEC_DIR/validation.md"
