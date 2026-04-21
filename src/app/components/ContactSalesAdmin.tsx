import React from "react";
import { Mail, ArrowRight } from "lucide-react";

export default function ContactSalesAdmin({
  integration_name,
}: {
  integration_name: string;
}) {
  const salesAdminEmail = "sales@example.com";

  return (
    <div className="flex items-center justify-center min-h-[400px] p-6">
      <div className="max-w-lg w-full text-center space-y-6">
        {/* Icon */}
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10">
          <Mail className="w-8 h-8 text-primary" />
        </div>
        
        {/* Heading */}
        <div className="space-y-2">
          <h2 className="text-card-foreground">
            Contact Sales for {integration_name}
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto">
            This integration requires setup assistance from our sales team. We'll help you get everything configured and ready to go.
          </p>
        </div>

        {/* CTA Button */}
        <div className="pt-2">
          <a
            href={`mailto:${salesAdminEmail}`}
            className="inline-block"
          >
            <button className="group bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-md transition-all duration-200 inline-flex items-center gap-2 shadow-sm hover:shadow">
              Contact Sales Team
              <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </a>
        </div>

        {/* Footer text */}
        <p className="text-muted-foreground pt-2">
          Typical response time: 24 hours
        </p>
      </div>
    </div>
  );
}