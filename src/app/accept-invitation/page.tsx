async function AcceptInvitation({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  return <div>AcceptInvitation</div>;
}

export default AcceptInvitation;
