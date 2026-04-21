/*
 * (C) Copyright 2010-2025 year hSenid Mobile Solutions (Pvt) Limited.
 * All Rights Reserved.
 *
 * These materials are unpublished, proprietary, confidential source code of
 * hSenid Mobile Solutions (Pvt) Limited and constitute a TRADE SECRET
 * of hSenid Mobile Solutions (Pvt) Limited.
 *
 * hSenid Mobile Solutions (Pvt) Limited retains all title to and intellectual
 * property rights in these materials.
 */

import React from "react";
import { DarkModeProvider } from "./components/DarkModeContext";
import EmptyStateShowcase from "./components/EmptyStateShowcase";

// This is a simple demo file that showcases the empty state components
// You can import this directly in your routing or use the ComponentsShowcase

export default function EmptyStatesDemo() {
  return (
    <DarkModeProvider>
      <EmptyStateShowcase />
    </DarkModeProvider>
  );
}
