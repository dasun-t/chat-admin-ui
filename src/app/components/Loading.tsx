/*
 * (C) Copyright 2010-2026 hSenid Mobile Solutions (Pvt) Limited.
 * All Rights Reserved.
 *
 * These materials are unpublished, proprietary, confidential source code of
 * hSenid Mobile Solutions (Pvt) Limited and constitute a TRADE SECRET
 * of hSenid Mobile Solutions (Pvt) Limited.
 *
 * hSenid Mobile Solutions (Pvt) Limited retains all title to and intellectual
 * property rights in these materials.
 */

import React from 'react';
import { LoaderCircle } from 'lucide-react';

const Loading: React.FC = () => {
  return (
    <div className="flex items-center justify-center h-full w-full">
      <div className="text-center">
        <LoaderCircle className="w-8 h-8 animate-spin text-brand-primary mx-auto mb-3" />
        <p className="text-sm text-brand-neutral">Loading...</p>
      </div>
    </div>
  );
};

export default Loading;
