import React from 'react';

const DIDBadge = () => {
  // Placeholder for DID
  const did = 'did:key:z6Mki…(truncated)';

  return (
    <div className="bg-qie-blue px-3 py-1 rounded-full text-sm">
      DID: {did}
    </div>
  );
};

export default DIDBadge;
